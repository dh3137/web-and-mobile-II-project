/*
@ASSESSME.USERID: dh3137
@ASSESSME.AUTHOR: Danis Harmandic
@ASSESSME.DESCRIPTION: Individual Project
@ASSESSME.ANALYZE: YES
*/

// JavaScript for the navigation menu
let dropdown = document.querySelectorAll('.drop');

for (var i = 0; i < dropdown.length; i++) {
    dropdown[i].addEventListener('click', function(event) {
        event.stopPropagation();
        this.classList.toggle('active');
    });
}

window.addEventListener('click', function() {
    for (var i = 0; i < dropdown.length; i++) {
        dropdown[i].classList.remove('active');
    }
});

//Image effects
let zoom = document.querySelectorAll('.zoom');
zoom.forEach(image => {
    image.addEventListener('mouseover', () => {
        image.style.transform = 'scale(1.075)';
    })
    image.addEventListener('mouseout', () => {
        image.style.transform = 'scale(1)';
    });
});

//Navigation for mobile
let menuTog = document.querySelector('.toggle');
let nav = document.querySelector('.navigation');
menuTog.addEventListener('click', function() {
    nav.classList.toggle('show');
});
