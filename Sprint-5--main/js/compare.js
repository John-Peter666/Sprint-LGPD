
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

function GetCarArrPosition(arr, carClass) {
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {
    
    
    if(carArr.length >=2 && el.checked) {
        alert("Só é possível comparar 2 carros");
        el.checked = false;
        return;
    }

    if(el.checked) {
        carArr.push(carClass);
    } else {
        const index = GetCarArrPosition(carArr, carClass);
       
        if (index !== -1) {
             carArr.splice(index,1);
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
    const compare0 = carArr[0];
    const compare1 = carArr[1];

    if (!compare0 || !compare1) return;

   
    const formatPrice = (price) => 'R$ ' + price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  
    document.getElementById("compare_image_0").innerHTML = `<img src="${compare0.image}" alt="${compare0.nome}" style="width: 150px; height: auto;">`;
    document.getElementById("compare_modelo_0").innerHTML = compare0.nome;
    document.getElementById("compare_alturacacamba_0").innerHTML = `${compare0.alturaCacamba} mm`;
    document.getElementById("compare_alturaveiculo_0").innerHTML = `${compare0.alturaVeiculo} mm`;
    document.getElementById("compare_alturasolo_0").innerHTML = `${compare0.alturaSolo} mm`;
    document.getElementById("compare_capacidadecarga_0").innerHTML = `${compare0.capacidadeCarga} Kg`;
    document.getElementById("compare_motor_0").innerHTML = compare0.motor;
    document.getElementById("compare_potencia_0").innerHTML = `${compare0.potencia} cv`;
    document.getElementById("compare_volumecacamba_0").innerHTML = `${compare0.volumeCacamba} L`;
    document.getElementById("compare_roda_0").innerHTML = compare0.roda;
    document.getElementById("compare_preco_0").innerHTML = formatPrice(compare0.preco);

    
    document.getElementById("compare_image_1").innerHTML = `<img src="${compare1.image}" alt="${compare1.nome}" style="width: 150px; height: auto;">`;
    document.getElementById("compare_modelo_1").innerHTML = compare1.nome;
    document.getElementById("compare_alturacacamba_1").innerHTML = `${compare1.alturaCacamba} mm`;
    document.getElementById("compare_alturaveiculo_1").innerHTML = `${compare1.alturaVeiculo} mm`;
    document.getElementById("compare_alturasolo_1").innerHTML = `${compare1.alturaSolo} mm`;
    document.getElementById("compare_capacidadecarga_1").innerHTML = `${compare1.capacidadeCarga} Kg`;
    document.getElementById("compare_motor_1").innerHTML = compare1.motor;
    document.getElementById("compare_potencia_1").innerHTML = `${compare1.potencia} cv`;
    document.getElementById("compare_volumecacamba_1").innerHTML = `${compare1.volumeCacamba} L`;
    document.getElementById("compare_roda_1").innerHTML = compare1.roda;
    document.getElementById("compare_preco_1").innerHTML = formatPrice(compare1.preco);
}