let foodDetails = [
    {
        imgUrl: 'https://tse1.mm.bing.net/th/id/OIP.Qwxo-poZCz12k2ck5ZE3xgHaF1?rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Zinger Burger',
        price: '$15.99',
        foodDescription: 'A crispy, golden-fried chicken fillet layered with fresh lettuce, creamy mayo, and soft sesame buns. Every bite is a perfect mix of crunch, flavor, and juiciness — a true fast-food classic!',
        id: 'lunch'
    },
    {
        imgUrl: 'https://tse3.mm.bing.net/th/id/OIP.aAn9k_cfXPlG4msLzBx76wHaFL?rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Chicken Shawarma',
        price: '$10.99',
        foodDescription: 'Tender, marinated chicken slices wrapped in soft pita bread, filled with fresh vegetables and drizzled with creamy garlic sauce. A flavorful, juicy, and perfectly balanced Middle Eastern favorite.',
        id: 'lunch'
    },
    {
        imgUrl: 'https://photo-cdn.urdupoint.com/show_img_new/cooking/cooking_images/250x200/pic_bd69c_1517857718.jpg._1',
        foodName: 'Halwa Puri',
        price: '$5.99',
        foodDescription: 'Traditional Pakistani breakfast delight served with soft, golden-fried puris, aromatic suji ka halwa, and flavorful chana or aloo ki bhujia. A sweet-savory combo that makes every morning special and satisfying.',
        id: 'breakFast'
    },
    {
        imgUrl: 'https://tse3.mm.bing.net/th/id/OIP.LJshN5ZvSXe0ySQFyrWvTQHaE8?w=842&h=562&rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Coffee (Latte / Cappuccino)',
        price: '$7.10',
        foodDescription: 'Freshly brewed coffee crafted to perfection. Smooth, creamy Latte for a mild, velvety taste — and rich, foamy Cappuccino for a bold, aromatic coffee experience. Served hot and comforting, just the way coffee lovers like it.',
        id: 'breakFast'
    },
    {
        imgUrl: 'https://img.freepik.com/premium-photo/chocolate-milkshake_849102-3855.jpg',
        foodName: 'Chocolate Shake',
        price: '$10.12',
        foodDescription: 'Rich, creamy, and irresistibly smooth — blended with premium chocolate syrup and chilled milk. A perfect chocolaty treat that’s refreshing, sweet, and full of indulgence in every sip.',
        id: 'shake'
    },
    {
        imgUrl: 'https://tse3.mm.bing.net/th/id/OIP.SMvy9j3UUwghiOjBBr0fBAHaFW?rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Strawberry Shake',
        price: '$4.00',
        foodDescription: 'Fresh, chilled, and delightfully sweet — made with real strawberries blended into a smooth, creamy shake. A refreshing pink treat bursting with fruity flavor in every sip.',
        id: 'shake'
    },
    {
        imgUrl: 'https://sethlui.com/wp-content/uploads/2019/03/kfc-mala-chicken-2019-1-600x400.jpg',
        foodName: 'Crispy Broast',
        price: '$20.19',
        foodDescription: 'Juicy, tender chicken pieces marinated with a secret blend of spices, then deep-fried to a golden, crispy perfection. Served hot and crunchy — a classic favorite for every fried chicken lover.',
        id: 'lunch'
    },
    {
        imgUrl: 'https://tse2.mm.bing.net/th/id/OIP.7WQwHodu1SDK-v5iHwLpLgHaEK?w=1156&h=651&rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Paratha Omelette Roll',
        price: '$3.98',
        foodDescription: 'A soft, flaky paratha wrapped around a perfectly cooked omelette, spiced with fresh herbs and chilies. A flavorful, satisfying, and on-the-go breakfast favorite.',
        id: 'breakFast'
    },
    {
        imgUrl: 'https://tse2.mm.bing.net/th/id/OIP.ncU0FJlghfHGgJxI3uCt8gHaE7?w=920&h=613&rs=1&pid=ImgDetMain&o=7&rm=3',
        foodName: 'Oreo Shake',
        price: '$8.70',
        foodDescription: 'Creamy, chocolatey, and indulgent — blended with crushed Oreo cookies and chilled milk for a sweet, crunchy, and utterly delicious shake. A treat for all cookie lovers!',
        id: 'shake'
    },
    {
        imgUrl: 'https://th.bing.com/th/id/R.9e215e42e32f206e2359c8b91ded3d2d?rik=tfh9inKRI1AE%2fQ&riu=http%3a%2f%2flocallylahore.com%2fwp-content%2fuploads%2ffl5-1.jpg&ehk=fE%2foI%2fjw4A4%2fFCzbvcsoeZVGjPFu97SzR%2fn%2b4QqV0e8%3d&risl=&pid=ImgRaw&r=0',
        foodName: 'Falooda',
        price: '11.70',
        foodDescription: 'A traditional, refreshing dessert drink made with vermicelli, sweet basil seeds, rose syrup, chilled milk, and a scoop of creamy ice cream on top. A colorful, flavorful, and indulgent treat perfect for hot days.',
        id: 'dessert'
    },
    {
        imgUrl: 'https://th.bing.com/th/id/R.22cf44532585376fb48526bd00b84962?rik=WwW%2fKIDB7BPevg&riu=http%3a%2f%2fwhatscookingmom.in%2fwp-content%2fuploads%2f2013%2f01%2fgajar-ka-halwa.jpg&ehk=BTqTaknFUE%2b2TzU394ZtJgs5v%2bhp80GN712%2bX%2bBJWuw%3d&risl=&pid=ImgRaw&r=0',
        foodName: 'Gajar ka Halwa',
        price: '$17.70',
        foodDescription: 'Classic Pakistani dessert made from fresh, grated carrots slow-cooked with milk, ghee, and sugar, garnished with nuts and a hint of cardamom. Rich, aromatic, and indulgently sweet — a true festive favorite.',
        id: 'dessert'
    },
]

let foodMenu = document.getElementById('foodMenu')

let totalItems = JSON.parse(localStorage.getItem('totalItems')) || foodDetails;
items(totalItems);

function items(item) {
    foodMenu.innerHTML = ''
    item.forEach(item => {

        let div1 = document.createElement('div')
        div1.style.textAlign = 'center'
        let img = document.createElement("img")
        img.src = item.imgUrl
        img.style.width = '120px'
        img.style.height = '120px'
        img.style.borderRadius = '10px'
        img.style.margin = '10px'
        foodMenu.appendChild(div1)
        div1.appendChild(img)

        let div2 = document.createElement('div')
        let h1 = document.createElement("h1")
        let span = document.createElement('span')

        h1.style.fontSize = '20px'
        h1.style.padding = '10px'
        let p = document.createElement('p')
        p.style.maxWidth = '400px'
        p.style.width = '400px'
        p.style.fontSize = '12px'
        h1.textContent = item.foodName
        p.textContent = item.foodDescription
        span.textContent = item.price
        span.style.marginLeft = '10px'
        span.style.color = 'rgb(196, 162, 53)'

        foodMenu.appendChild(div2)
        div2.appendChild(h1)
        div2.appendChild(p)
        h1.appendChild(span)
    });
}


let allBtn = document.getElementById('allBtn');
let breakFastBtn = document.getElementById('breakfastBtn')
let lunchBtn = document.getElementById('lunchBtn');
let shakesBtn = document.getElementById('shakesBtn')
let dessertBtn = document.getElementById('dessertBtn')
let searchItem = document.getElementById('searchItem')
let SearchBtn = document.getElementById('SearchBtn')

allBtn.addEventListener('click', () => {
    goItem(foodDetails)
})

breakFastBtn.addEventListener('click', () => {
    let breakFastItem = foodDetails.filter((item) => {
        if (item.id === 'breakFast') return item

    })

    goItem(breakFastItem)
})




lunchBtn.addEventListener('click', () => {
    foodMenu.innerHTML = ''
    let lunchItem = foodDetails.filter((item) => {
        if (item.id === 'lunch') return item
    })

    goItem(lunchItem)
})

shakesBtn.addEventListener('click', () => {
    let shakesItem = foodDetails.filter((item) => {
        if (item.id === 'shake') return item
    })

    goItem(shakesItem)
})


dessertBtn.addEventListener('click', () => {
    let dessertItem = foodDetails.filter((item) => {
        if (item.id === 'dessert') return item
    })

    goItem(dessertItem)
})

SearchBtn.addEventListener('click', () => {
    let uniqItem = foodDetails.find((item) => {
        if (item.foodName.toLowerCase() === searchItem.value.toLowerCase()) return item
    })

    if (uniqItem) {
        goItem([uniqItem])
    } else {
        foodMenu.innerHTML = '<h1>No Item</h1>'
        localStorage.setItem('totalItems', JSON.stringify([]));
    }

})

function goItem(item) {
    localStorage.setItem('totalItems', JSON.stringify(item))
    items(item);
}

