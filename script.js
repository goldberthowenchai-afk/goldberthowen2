let tombol = document.querySelectorAll("button");

tombol.forEach(function(btn){

    btn.addEventListener("click", function(){

        if(btn.innerText == "Beli"){
            alert("Produk berhasil dibeli!");
        }

    });

});