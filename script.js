const menutoggle = document.querySelector('.menu-toggle');
const navlinks = document.querySelector('.nav-links');
 
if(menutoggle && navlinks){
    menutoggle.addEventListener('click', () => {
        navlinks.classList.toggle('active');
    });
}

// typing effect only on home page
const typing = document.querySelector('.typing');

if(typing){
    const textarray = ["Web Developer", "Designer", "It Support"];
    let i = 0;
    let j = 0;
    let isDeleting = false;

    function typeeffect(){
        let currentText = textarray[i];
    
    if(isDeleting){
        j--;
    }else{
        j++;
    }

 
typing.textContent = currentText.substring(0, j);

if(!isDeleting && j === currentText.length){
    isDeleting = true;
    setTimeout(typeeffect, 1000);
    return;
}

if(isDeleting && j===0){
    isDeleting = false;
    i = (i + 1) % textarray.length;
}

setTimeout(typeeffect, 100);
}

typeeffect();
}

