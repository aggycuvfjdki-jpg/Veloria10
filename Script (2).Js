let currentLang='ar';
let cart=[];

const translations={
    ar:{home:"مرحباً بكم في متجرنا", women:"حريمي", men:"رجالي", cart:"السلة",
        size:"اختر المقاس", selectSize:"اختر المقاس", quantity:"الكمية", addToCart:"أضف للسلة",
        emptyCart:"السلة فارغة 😢", back:"العودة للمتجر", alertSize:"اختر المقاس أولاً", alertQty:"اختر عدد صحيح"},
    en:{home:"Welcome to our Store", women:"Women", men:"Men", cart:"Cart",
        size:"Select Size", selectSize:"Select Size", quantity:"Quantity", addToCart:"Add to Cart",
        emptyCart:"Cart is Empty 😢", back:"Back to Store", alertSize:"Please select a size first", alertQty:"Please select a valid quantity"}
};

const productsWomen = [
  {img:"https://i.ibb.co/qFRFb1NS/IMG-20251202-WA0055.jpg", name:{ar:"سوت MIU MIU", en:"MIU MIU Suit"}, desc:{ar:"تطريز تحفه", en:"Amazing Embroidery"}, price:"1500ج"},
  {img:"https://i.ibb.co/Zpdp2vmn/IMG-20251202-WA0063.jpg", name:{ar:"سويت شيرت كابشو NY 😍😍", en:"NY Hoodie Sweatshirt 😍😍"}, desc:{ar:"تحفه", en:"Amazing"}, price:"900ج"},
  {img:"https://i.ibb.co/3YGP17Fg/IMG-20251202-WA0064.jpg", name:{ar:"تيشيرت قطن تايجر", en:"Tiger Cotton T-Shirt"}, desc:{ar:"تحفه", en:"Amazing"}, price:"750ج"},
  {img:"https://i.ibb.co/gbsmR2QF/IMG-20251202-WA0049.jpg", name:{ar:"الاوتفيت كامل", en:"Complete Outfit"}, desc:{ar:"البنطلون أوفر سايز، الاسكارف ملتون قطن ١٠٠٪؜", en:"Oversize Pants, Cotton Scarf 100%"}, price:"1200ج"},
  {img:"https://i.ibb.co/k6XNzpCv/IMG-20251202-WA0056.jpg", name:{ar:"بيزك عجينه سبعه", en:"Basic Dough Seven"}, desc:{ar:"الخامه: عجينه", en:"Material: Dough"}, price:"950ج"},
  {img:"https://i.ibb.co/ynD18y6Y/IMG-20251202-WA0050.jpg", name:{ar:"سويشتيرت 95 محجر", en:"Sweatshirt 95 Mahjar"}, desc:{ar:"تحفه اوفر اوفر سايز", en:"Amazing Oversize"}, price:"950ج"},
  {img:"https://i.ibb.co/CpVhGxv1/IMG-20251202-WA0059.jpg", name:{ar:"سويتشيرت محجر", en:"Mahjar Sweatshirt"}, desc:{ar:"أوفر سايز", en:"Oversize"}, price:"850ج"},
  {img:"https://i.ibb.co/Nd9xQQTK/IMG-20251202-WA0060.jpg", name:{ar:"سويتشيرت محجر استرس", en:"Mahjar Stress Sweatshirt"}, desc:{ar:"أوفر سايز", en:"Oversize"}, price:"950ج"},
  {img:"https://i.ibb.co/XfrR6Mfn/IMG-20251202-WA0058.jpg", name:{ar:"الاوف شلدر", en:"Off Shoulder"}, desc:{ar:"أنيق وعصري", en:"Elegant & Trendy"}, price:"1100ج"}
];

const productsMen = [
  {img:"https://i.ibb.co/zV9BRnfF/images-3.jpg", name:{ar:"هودي أسود شبابي", en:"Black Youth Hoodie"}, desc:{ar:"جرأة الهيب هوب بلمسة قوطية", en:"Hip Hop with Gothic Touch"}, price:"1200ج"},
  {img:"https://i.ibb.co/s9Z82ZK7/images-2.jpg", name:{ar:"جاكيت شتوي أسود", en:"Black Winter Jacket"}, desc:{ar:"بطانة داخلية من الفرو الرمادي", en:"Gray Fur Lining"}, price:"950ج"},
  {img:"https://i.ibb.co/vvd2196b/41dq-HPq-K7-L-AC-SY1000.jpg", name:{ar:"تيشيرت سباق أسود", en:"Black Racing T-Shirt"}, desc:{ar:"طبعة سباق بالأزرق والأبيض", en:"Racing Print Blue & White"}, price:"350ج"},
  {img:"https://i.ibb.co/0RgXtnLF/images-1.jpg", name:{ar:"تيشيرت رياضي أزرق", en:"Blue Sports T-Shirt"}, desc:{ar:"طبعة سيارة كلاسيكية", en:"Classic Car Print"}, price:"350ج"},
  {img:"https://i.ibb.co/xSkdL1N8/31gjfi8l-Uu-L-AC.jpg", name:{ar:"سويت شيرت أبيض", en:"White Sweatshirt"}, desc:{ar:"أناقة بسيطة بلمسة عصرية", en:"Simple Elegance"}, price:"1100ج"},
  {img:"https://i.ibb.co/KxGJh078/images.jpg", name:{ar:"قميص بولو", en:"Polo Shirt"}, desc:{ar:"فخامة الملمس وعمق اللون", en:"Luxurious Texture & Deep Color"}, price:"550ج"}
];

const homeContainer=document.getElementById('homeContainer');
const container=document.getElementById('productContainer');
const modal=document.getElementById('productModal');
const modalImg=document.getElementById('modalImg');
const modalName=document.getElementById('modalName');
const modalDesc=document.getElementById('modalDesc');
const modalPrice=document.getElementById('modalPrice');
const closeModal=document.getElementById('closeModal');
const addToCartBtn=document.getElementById('addToCart');
const sizeSelect=document.getElementById('sizeSelect');
const quantityInput=document.getElementById('quantityInput');
const sizeLabel=document.getElementById('sizeLabel');
const quantityLabel=document.getElementById('quantityLabel');
const homeBtn=document.getElementById('homeBtn');
const womenBtn=document.getElementById('womenBtn');
const menBtn=document.getElementById('menBtn');
const cartBtn=document.getElementById('cartBtn');

let currentCategory=null;
let currentProduct=null;

function setLangTexts(){
    homeContainer.textContent=translations[currentLang].home;
    homeBtn.textContent=translations[currentLang].home;
    womenBtn.textContent=translations[currentLang].women;
    menBtn.textContent=translations[currentLang].men;
    cartBtn.textContent=translations[currentLang].cart;
    sizeLabel.textContent=translations[currentLang].size;
    sizeSelect.options[0].text=translations[currentLang].selectSize;
    quantityLabel.textContent=translations[currentLang].quantity;
    addToCartBtn.textContent=translations[currentLang].addToCart;
}
setLangTexts();

function changeLang(lang){
    currentLang=lang;
    setLangTexts();
    if(currentCategory) showCategory(currentCategory);
}

homeBtn.addEventListener('click',()=>{container.innerHTML=""; homeContainer.style.display='flex';});
womenBtn.addEventListener('click',()=>showCategory('women'));
menBtn.addEventListener('click',()=>showCategory('men'));
cartBtn.addEventListener('click',()=>showCart());

function showCategory(category){
    homeContainer.style.display='none';
    container.innerHTML='';
    currentCategory=category;
    const list = category==='women'?productsWomen:productsMen;
    list.forEach(p=>{
        const card=document.createElement('div');
        card.className='product-card';
        card.innerHTML=`<img src="${p.img}"><div class="product-info"><h3>${p.name[currentLang]}</h3><p>${p.price}</p></div>`;
        card.addEventListener('click',()=>openModal(p));
        container.appendChild(card);
    });
}

function openModal(product){
    currentProduct=product;
    modal.style.display='flex';
    modalImg.src=product.img;
    modalName.textContent=product.name[currentLang];
    modalDesc.textContent=product.desc[currentLang];
    modalPrice.textContent=product.price;
    sizeSelect.value="";
    quantityInput.value=1;
}

closeModal.addEventListener('click',()=>{modal.style.display='none';});
window.addEventListener('click',(e)=>{if(e.target===modal) modal.style.display='none';});

addToCartBtn.addEventListener('click',()=>{
    const size=sizeSelect.value;
    const qty=parseInt(quantityInput.value);
    if(!size){ alert(translations[currentLang].alertSize); return;}
    if(qty<1){ alert(translations[currentLang].alertQty); return;}
    const existing=cart.find(i=>i.name===currentProduct.name[currentLang] && i.size===size);
    if(existing){ existing.quantity+=qty; } 
    else{ cart.push({name:currentProduct.name[currentLang], size:size, quantity:qty, price:currentProduct.price});}
    alert(`${qty} قطعة من ${currentProduct.name[currentLang]} أضيفت للسلة!`);
    updateCartCounter();
    modal.style.display='none';
});

function updateCartCounter(){
    let total=cart.reduce((sum,i)=>sum+i.quantity,0);
    let counter=document.getElementById('cartCounter');
    if(!counter){
        counter=document.createElement('div');
        counter.id='cartCounter';
        counter.style.position='fixed';
        counter.style.top='15px';
        counter.style.right='15px';
        counter.style.background='#00ffff';
        counter.style.color='#000';
        counter.style.padding='8px 12px';
        counter.style.borderRadius='50%';
        counter.style.fontWeight='bold';
        counter.style.zIndex='1000';
        document.body.appendChild(counter);
    }
    counter.textContent=total;
}

function showCart(){
    container.innerHTML='';
    if(cart.length===0){ container.innerHTML=`<h2 style="text-align:center;color:#00ffff;">${translations[currentLang].emptyCart}</h2>`; return;}

    const table=document.createElement('table');
    table.style.width='100%';
    table.style.borderCollapse='collapse';

    table.innerHTML=`<tr style="background:#8a2be2;color:#fff;">
        <th>المنتج / Product</th>
        <th>المقاس / Size</th>
        <th>عدد القطع / Qty</th>
        <th>سعر القطعة / Price</th>
        <th>الإجمالي / Total</th>
        <th>حذف / Remove</th>
    </tr>`;

    let grandTotal=0;

    cart.forEach((item,index)=>{
        const priceNumber=parseInt(item.price.replace(/[^\d]/g,''));
        const total=priceNumber*item.quantity;
        grandTotal+=total;

        const row=document.createElement('tr');
        row.style.textAlign='center';
        row.style.background=index%2===0?'#1b1c35':'#242542';

        row.innerHTML=`
            <td>${item.name}</td>
            <td>${item.size}</td>
            <td>${item.quantity}</td>
            <td>${item.price}</td>
            <td>${total}ج</td>
            <td><button onclick="removeFromCart(${index})" style="padding:5px 10px;border:none;border-radius:5px;background:#ff0044;color:#fff;cursor:pointer;">X</button></td>
        `;

        table.appendChild(row);
    });

    const totalRow=document.createElement('tr');
    totalRow.innerHTML=`
        <td colspan="4" style="text-align:right;font-weight:bold;">المجموع النهائي / Total:</td>
        <td colspan="2" style="text-align:left;font-weight:bold;">${grandTotal}ج</td>
    `;
    totalRow.style.background='#8a2be2';
    totalRow.style.color='#fff';

    table.appendChild(totalRow);
    container.appendChild(table);
}

function removeFromCart(index){
    cart.splice(index,1);
    showCart();
    updateCartCounter();
}