'use strict';
const form=document.getElementById('contact-form');
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const subject='OliveGameStudio website enquiry';
    const body='Name: '+data.get('firstName')+' '+data.get('lastName')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message');
    const uri='mailto:support@olivegame.studio?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    document.getElementById('form-status').textContent='Your email app should open with a draft. Review it and send it when ready.';
    window.location.href=uri;
  });
}
