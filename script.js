let main = document.getElementById ("main");
let arr=  ["https://i.pinimg.com/1200x/06/d1/3d/06d13d5b724a11952f8b8c92a92ba64a.jpg",
           "https://i.pinimg.com/736x/5a/22/32/5a2232ec1a02aedecbbde57c6e1f0395.jpg",
           "https://i.pinimg.com/1200x/65/61/31/6561312846905d118b2a323fa1bfb7de.jpg",
           "https://i.pinimg.com/736x/51/54/1a/51541a45f2da200727e78680f1b2a67e.jpg",
           "https://i.pinimg.com/736x/4e/04/9b/4e049b634ec46d8e393e1588528470a8.jpg",
           "https://i.pinimg.com/736x/d2/ee/b1/d2eeb1a3a81b6f3da453cbba762d6e3b.jpg",
           "https://i.pinimg.com/1200x/13/6e/a0/136ea0e1f2cc91c3dcadb0446286aa4c.jpg",
           "https://i.pinimg.com/736x/26/c4/6d/26c46daee7f67d2305862207f928b8d8.jpg",
           "https://i.pinimg.com/1200x/99/09/0a/99090addc82c678955a41107351d8cde.jpg",
           "https://i.pinimg.com/1200x/3a/23/58/3a2358c01fb4041a84af230463bcc485.jpg",
           "https://i.pinimg.com/736x/17/51/e8/1751e8e7befc58b561f260de94d51925.jpg",
           "https://i.pinimg.com/736x/af/bd/f3/afbdf3ecda0dc3d5046b14e5d446e943.jpg",
           "https://i.pinimg.com/736x/7b/ad/e3/7bade319c127cf2dfca34bb8a3b5406f.jpg",
           "https://i.pinimg.com/1200x/ed/b3/0c/edb30ca2e3816aad09039a98182ee0eb.jpg",
           "https://i.pinimg.com/736x/0e/19/60/0e1960f68c66d20a7e661f608ad06ec8.jpg"];

let s = "";           
for( i=1; i<=48; i++){
    let r= Math.floor(Math.random()*(arr.length))
    s+= `<div class="card"><img src = ${arr[r]}></div>`
}
main.innerHTML= s;