function previewImage(event) {
    const reader = new FileReader();
    reader.onload = function(){
        const output = document.getElementById('photo-preview');
        const placeholder = document.getElementById('photo-placeholder');
        output.src = reader.result;
        output.classList.remove('hidden');
        placeholder.classList.add('hidden');
    };
    if(event.target.files[0]) {
        reader.readAsDataURL(event.target.files[0]);
    }
}