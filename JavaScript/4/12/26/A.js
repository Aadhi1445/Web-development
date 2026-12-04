let container = document.getElementById('container')

const getData = async () => {
    try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json();

        
        data.map((value) => {   
            // console.log(value);
                     
            container.innerHTML += `
                <div class="card">
                    <img src="${value.image}">
                    <p>${value.price}</p>
                    <p>${value.title}</p>
                </div>
            `
        })

    } catch (err) {
        console.log(err)
    }
};

getData();
























// fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(data => console.log(data))
//     .catch(err => console.log(err))

// let display = document.getElementById("display")

// const getData = async () => {
//   try {
//     const res = await fetch("https://fakestoreapi.com/products");
//     const data = await res.json();

//     display.src = data[0].image

//   } catch (err) {
//     console.log(err);
//   }
// };

// getData();




// let display = document.getElementById("display");

// const getData = async () => {
//     try {
//         const res = await fetch("https://fakestoreapi.com/products");
//         const data = await res.json();

//         for (let i = 0; i < data.length; i++) {
//             let img = document.createElement("img");

//             img.src = data[i].image;
//             img.width = 100;

//             display.appendChild(img);
//         }

//     } catch (err) {
//         console.log(err);
//     }
// };

// getData();