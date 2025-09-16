console.log("video js added");

const loadCatagories = async () =>{
    try{
    const res = await fetch("https://openapi.programming-hero.com/api/phero-tube/categories");
    const data= await res.json();
    displayCatagorise(data.categories);
    }
    catch(error){
        console.error("Error :", error);
    }
}
const loadVideos = async () =>{
    try{
    const res = await fetch("https://openapi.programming-hero.com/api/phero-tube/videos");
    const data= await res.json();
    displayVideos(data.videos);
    }
    catch(error){
        console.error("Error :", error);
    }
}







const displayVideos = (videos) =>{
    
    const videosContainer =document.getElementById("videos");

    videos.forEach(video =>{
        console.log(video)
        const card = document.createElement("div");
        card.classList=`card bg-base-100  shadow-sm`
        card.innerHTML=`
            
            <figure class="h-[200px] relative">
                <img
                src=${video.thumbnail}
                class=" h-full w-full object-cover"
                alt="Shoes" />

                ${video.others.posted_date.length===0? "": `<span class="absolute right-3 bottom-2 bg-black text-white rounded-sm p-1"> ${video.others.posted_date}</span>`}
                
            </figure>
            <div class="px-0 py-2 flex gap-2">
                <div>
                    <img src= ${video.authors[0].profile_picture}  class="h-10 w-10 rounded-full object-cover"/>
                </div>
                <div>
                    <h2 class="font-bold text-xl">${video.title}</h2>
                    <div class="flex items-center gap-2">
                        <p>${video.authors[0].profile_name}</p>
                        
                        ${video.authors[0].verified? ` <img class="h-5" src="https://img.icons8.com/?size=48&id=D9RtvkuOe31p&format=png"/>`:""}
                    </div>
                    <p>${video.others.views}</p>
                </div>
            </div>
        `;

        videosContainer.appendChild(card);
    })
}



const displayCatagorise = (categories)=>{
   const categoriesContainer = document.getElementById("catagories");
    categories.forEach(item => {
        // console.log(item)
        const button = document.createElement("button");
        button.classList=`btn btn-primary `
        button.innerText=item.category;

        categoriesContainer.appendChild(button);
    });

}

loadCatagories();
loadVideos()