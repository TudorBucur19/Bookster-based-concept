const bookName = document.getElementById('title1');
let params = new URLSearchParams(window.location.search);
bookName.innerHTML = params.get('testkey');
