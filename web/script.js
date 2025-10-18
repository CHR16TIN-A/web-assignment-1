function showWelcome() {
    alert("Hello, welcome to my page!");
}

const profilePic = document.getElementById('profile-pic');
profilePic.addEventListener('mouseover', function() {
    document.body.style.backgroundColor = '#ffe082';
});

profilePic.addEventListener('mouseout', function() {
    document.body.style.backgroundColor = '#f0f4f8';
});
