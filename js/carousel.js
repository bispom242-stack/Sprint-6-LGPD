

//carousel

//Array storage class
let carouselArr = [];

//class Carousel
class Carousel {
    constructor(img, texto, link) {
        this.img = img;
        this.texto = texto;
        this.link = link;
    }

    
      
    static Start(arr){
        if(arr){
            
            if(arr && arr.length > 0){
                Carousel._arr = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.next();
                Carousel._interval = setInterval(function(){ Carousel.next(); },3000);
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }
    }
    
    static next(){
    
        const currentItem = Carousel._arr[Carousel._sequence];
        
       
        Carousel.updateScreen(currentItem); 
        
        
        Carousel._sequence++; 
        
       
        if(Carousel._sequence >= Carousel._size){
            Carousel._sequence = 0;
        }
    }

    static prev(){
        // move sequence back one and update screen
        Carousel._sequence--;
        if(Carousel._sequence < 0){
            Carousel._sequence = Carousel._size - 1;
        }

        const currentItem = Carousel._arr[Carousel._sequence];
        Carousel.updateScreen(currentItem);
        // reset automatic interval
        Carousel._resetInterval();
    }

    static _resetInterval(){
        if(Carousel._interval){
            clearInterval(Carousel._interval);
        }
        Carousel._interval = setInterval(function(){ Carousel.next(); },3000);
    }

    static updateScreen(item) {
        
   
        const carouselDiv = document.getElementById('carousel');
        const titleDiv = document.getElementById('carousel-title');

        carouselDiv.innerHTML = '';
        titleDiv.innerHTML = '';

        
    
        const newImg = document.createElement('img');
     
        newImg.src = 'img/' + item.img; 
        newImg.alt = item.texto; 
        newImg.className = 'slide-image'; 


        carouselDiv.appendChild(newImg); 
        
        // create prev/next buttons
        const btnPrev = document.createElement('button');
        btnPrev.className = 'carousel-btn carousel-prev';
        btnPrev.setAttribute('aria-label','Anterior');
        btnPrev.textContent = '<';
        btnPrev.addEventListener('click', function(e){
            e.preventDefault();
            Carousel.prev();
        });

        const btnNext = document.createElement('button');
        btnNext.className = 'carousel-btn carousel-next';
        btnNext.setAttribute('aria-label','Próximo');
        btnNext.textContent = '>';
        btnNext.addEventListener('click', function(e){
            e.preventDefault();
            Carousel.next();
            Carousel._resetInterval();
        });

        // append buttons around the image
        carouselDiv.appendChild(btnPrev);
        carouselDiv.appendChild(btnNext);

        const newTitleLink = document.createElement('a');
        newTitleLink.href = item.link; 
        
        const newTitle = document.createElement('h1');
        newTitle.textContent = item.texto; 
        
        newTitleLink.appendChild(newTitle); 

        titleDiv.appendChild(newTitleLink);
    }
};
