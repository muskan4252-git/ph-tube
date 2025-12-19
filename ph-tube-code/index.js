function loadCetagories () {
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then(res => res.json())
    .then(data => displayCetagories(data.categories))
}
const showLoader = () => {
  document.getElementById('loader').classList.remove('hidden');
  document.getElementById('video-container').classList.add('hidden');
}
const hideLoader = () => {
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('video-container').classList.remove('hidden');
}
function loadVideos (search_text = "") {
  showLoader()
  fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${search_text}`)
  .then(response => response.json())
.then(data => {
  removeActiveClass();
  document.getElementById('btn-all').classList.add('active')
  displayVideos(data.videos)
})
}
const loadVideoDetails = (detailID) => {
  const url = `https://openapi.programming-hero.com/api/phero-tube/video/${detailID}`
  fetch(url)
  .then(res => res.json())
  .then(data => displayDetails(data.video))
}
const displayDetails = (video) => {
  document.getElementById('videoDetails').showModal();
  const detailsContainer = document.getElementById('details_container');
  detailsContainer.innerHTML = `
  <div class="card bg-base-100 image-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>${video.description} </p>
  </div>
</div>
  `
}
const displayVideos = (videos) => {
  const videoContainer = document.getElementById("video-container")
  if(videos.length == 0){
    videoContainer.innerHTML = `
    <div class="text-center py-25 col-span-full flex flex-col justify-center items-center">
        <img class="w-[110px]" src="Icon.png" alt="">
        <p class="text-2xl font-bold py-5">Oops!! Sorry, There is no <br> content here</p>
     </div>
    `
    hideLoader()
    return;
  }
  videoContainer.innerHTML = "";
  videos.forEach (video => {
  console.log(video)
  const videoCard = document.createElement('div')
  videoCard.innerHTML = `
  <div class="card bg-base-100">
   <figure class="relative">
    <img class="h-[190px] w-full object-cover"
      src="${video.thumbnail}"
      alt="Shoes" />
      <span class="bg-black text-white text-sm rounded p-1 absolute bottom-2 right-2">3hrs 56 min ago</span>
   </figure>
  <div class="flex gap-3 py-5 px-2">
    <div>
        <div class="avatar">
        <div class="ring-primary ring-offset-base-100 w-10 rounded-full ring-offset-2">
        <img src="${video.authors[0].profile_picture}" />
  </div>
  </div>
    </div>
    <div class="space-y-1">
        <h2 class="font-semibold text-xl">${video.title}</h2>
        <div class="flex gap-1">
            <h4 class="text-sm text-gray-400">${video.authors[0].profile_name}</h4>
            ${video.authors[0].verified == true ? `<img class="w-5 h-5" src="https://img.icons8.com/?size=48&id=98A4yZTt9abw&format=png" alt="">` : ``}
        </div>
        <h4 class="text-sm text-gray-400">${video.others.views}</h4>

    </div>
  </div>
  <button onclick="loadVideoDetails('${video.video_id}')" class="btn btn-block">Video Details</button>
</div>
  ` 
  videoContainer.append(videoCard) 
   })
  hideLoader() 
}
function loadCetagoriesVedio (id) {
  showLoader()
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`
  console.log(url)

  fetch(url)
  .then(res => res.json())
  .then(data => {
    removeActiveClass();
    const clickedBtn = document.getElementById(`btn-${id}`)
    clickedBtn.classList.add('active')
    displayVideos(data.category)
  })
 }

function displayCetagories (categories) {
  const cetagoryContainer = document.getElementById('cetagory-container')
  for(const ceta of categories){
    // console.log(ceta)
    const createDiv = document.createElement('div')
    createDiv.innerHTML = `
    <button id="btn-${ceta.category_id}" onclick="loadCetagoriesVedio(${ceta.category_id})" class="btn btn-sm hover:bg-red-500 hover:text-white">${ceta.category}</button>
    ` 
    cetagoryContainer.append(createDiv)
  }  
}
function removeActiveClass () {
  const activebuttons = document.getElementsByClassName('active')
  for(const button of activebuttons){
    button.classList.remove('active')
  }
}
document.getElementById('search_input').addEventListener("keyup", (event) => {
  const input = event.target.value;
  loadVideos(input);
})
loadCetagories()
