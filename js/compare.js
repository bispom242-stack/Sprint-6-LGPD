
//car
let carArr = [];

class Car {
   

    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image){
       this.nome = nome;
       this.preco = preco;
       this.alturaCacamba = alturaCacamba;
             this.alturaVeiculo = alturaVeiculo;
             this.alturaSolo = alturaSolo;
             this.capacidadeCarga = capacidadeCarga;
             this.motor = motor;
             this.potencia = potencia;
             this.volumeCacamba = volumeCacamba;
             this.roda = roda;
             this.image = image;
         }
} 

// search on array if exist carClass returning 1 if not return -1
function GetCarArrPosition(arr, carClass) {
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome  === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {
    if(!(carClass instanceof Car)){
        throw "You need set a Car Class";
    }

    // If checkbox checked, try add; otherwise remove
    if(el.checked){
        if(carArr.length >= 2){
            // don't allow more than 2 selections
            el.checked = false;
            alert('Só é possível comparar 2 carros por vez.');
            return;
        }

        // avoid duplicates
        if(GetCarArrPosition(carArr, carClass) === -1){
            carArr.push(carClass);
        }
    } else {
        // remove from array if exists
        const pos = GetCarArrPosition(carArr, carClass);
        if(pos !== -1){
            carArr.splice(pos, 1);
        }
    }
}

function ShowCompare() {
    if(carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare(){
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable() {
    
    // fill two columns (0 and 1) with selected cars or empty if missing
    for(let i = 0; i < 2; i++){
        const car = carArr[i] || null;

        // image
        const imgCell = document.getElementById(`compare_image_${i}`);
        if(imgCell){
            imgCell.innerHTML = car ? `<img src="${car.image}" style="max-width:180px;">` : '';
        }

        const setText = (idBase, value) => {
            const el = document.getElementById(idBase + '_' + i);
            if(el){
                el.textContent = value || '';
            }
        }

        if(car){
            setText('compare_modelo', car.nome);
            setText('compare_alturacacamba', car.alturaCacamba);
            setText('compare_alturaveiculo', car.alturaVeiculo);
            setText('compare_alturasolo', car.alturaSolo);
            setText('compare_capacidadecarga', car.capacidadeCarga);
            setText('compare_motor', car.motor);
            setText('compare_potencia', car.potencia);
            setText('compare_volumecacamba', car.volumeCacamba);
            setText('compare_roda', car.roda);
            setText('compare_preco', typeof car.preco === 'number' ? ('R$ ' + car.preco.toLocaleString('pt-BR')) : car.preco);
        } else {
            setText('compare_modelo', '');
            setText('compare_alturacacamba', '');
            setText('compare_alturaveiculo', '');
            setText('compare_alturasolo', '');
            setText('compare_capacidadecarga', '');
            setText('compare_motor', '');
            setText('compare_potencia', '');
            setText('compare_volumecacamba', '');
            setText('compare_roda', '');
            setText('compare_preco', '');
        }
    }
}

// ensure compare panel hidden on load and table cleared
document.addEventListener('DOMContentLoaded', function(){
    const compareEl = document.getElementById('compare');
    if(compareEl){
        compareEl.style.display = 'none';
    }
    // clear table fields if present
    UpdateCompareTable();
});

