const {app}=require('@azure/functions');
app.http('language',{methods:['POST'],authLevel:'anonymous',async handler(req){
  const env=process.env;
  if(!env.PILOT_CODE || env.PILOT_CODE.length<16 || req.headers.get('x-pilot-code')!==env.PILOT_CODE)return {status:403};
  const input=await req.json().catch(()=>null);
  const {mode,text,from}=input||{};
  const speech=mode==='speech';
  if(typeof text!=='string'||!text.trim()||text.length>(speech?4000:10000)||
    (!speech&&(mode!=='translate'||!['pl','ru'].includes(from))))return {status:400};
  const key=speech?env.SPEECH_KEY:env.TRANSLATOR_KEY;
  const region=speech?env.SPEECH_REGION:env.TRANSLATOR_REGION;
  if(!key||!region||!/^[a-z0-9]+$/.test(region))return {status:503};
  const headers={'Ocp-Apim-Subscription-Key':key};
  let url,body;
  if(speech){
    url='https://'+region+'.tts.speech.microsoft.com/cognitiveservices/v1';
    headers['Content-Type']='application/ssml+xml';
    headers['X-Microsoft-OutputFormat']='audio-24khz-48kbitrate-mono-mp3';
    const safe=text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    body='<speak version="1.0" xml:lang="pl-PL"><voice name="pl-PL-ZofiaNeural">'+safe+'</voice></speak>';
  }else{
    url='https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from='+from+'&to='+(from==='ru'?'pl':'ru');
    if(region!=='global')headers['Ocp-Apim-Subscription-Region']=region;
    headers['Content-Type']='application/json';
    body=JSON.stringify([{Text:text}]);
  }
  try{
    const response=await fetch(url,{method:'POST',headers,body,signal:AbortSignal.timeout(20000)});
    if(!response.ok)return {status:response.status===429?429:502};
    if(speech)return {body:Buffer.from(await response.arrayBuffer()),headers:{'Content-Type':'audio/mpeg','Cache-Control':'no-store'}};
    const result=(await response.json())[0].translations[0].text;
    return result?{jsonBody:{text:result},headers:{'Cache-Control':'no-store'}}:{status:502};
  }catch{return {status:502}}
}});