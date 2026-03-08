let input = document.querySelector('input[type="file"]');
let form = document.querySelector('.formAvatar');

input.addEventListener('change', function() {
    let file = this.files[0];
    if (file) {

        let repl_div = document.querySelector('div #profilePreview');
        if (repl_div != null) {
            let repl_img = document.createElement('img');
            repl_img.id = 'profilePreview';
            repl_div.replaceWith(repl_img);
        }
        let preview = document.getElementById('profilePreview');

        let reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result;
        }
        reader.readAsDataURL(file);

        form.submit();
    }
});