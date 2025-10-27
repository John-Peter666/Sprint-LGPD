let carouselArr = [];

class Carousel {
    
    constructor(img,texto,link){
        this.img = img;
        this.texto = texto;
        this.link = link;
        
    }
      
    static Show(){
        const carousel = document.getElementById("carousel"); 
        const carouselTitle = document.getElementById("carousel-title");
        const atual = Carousel._arr[Carousel._sequence];

        carousel.innerHTML = `<img src="img/${atual.img}" alt="">
            <div id="carousel-prev" onclick="Carousel.Prev()">&#10094;</div>
            <div id="carousel-next" onclick="Carousel.Next()">&#10095;</div>`;
        carouselTitle.innerHTML = `<a href="${atual.link}">${atual.texto}</a>`;
    }

    static Start(arr){
        if(arr){
            if(arr && arr.length > 0){
                Carousel._arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Show();
                Carousel._interval = setInterval(function(){ Carousel.Next(); },3000);
            }
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    static Next(){
        if(Carousel._interval) {
            clearInterval(Carousel._interval);
        }
        
        Carousel._sequence++;
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }
        Carousel.Show();
    }

    static Prev(){
        if(Carousel._interval) {
            clearInterval(Carousel._interval);
        }
        
        Carousel._sequence--;
        if(Carousel._sequence < 0){
            Carousel._sequence = Carousel._size - 1;
        }
        Carousel.Show();
    }
};