const episodes = [
{
title: "Episode 1",
images: [
"https://picsum.photos/800/1000?1",
"https://picsum.photos/800/1000?2",
"https://picsum.photos/800/1000?3"
]
},
{
title: "Episode 2",
images: [
"https://picsum.photos/800/1000?4",
"https://picsum.photos/800/1000?5",
"https://picsum.photos/800/1000?6"
]
},
{
title: "Episode 3",
images: [
"https://picsum.photos/800/1000?7",
"https://picsum.photos/800/1000?8",
"https://picsum.photos/800/1000?9"
]
}
]

let currentEpisode = 0

const episodeList = document.getElementById("episodes")
const container = document.getElementById("webtoon-container")
const title = document.getElementById("episode-title")

function renderEpisode(index){

container.innerHTML = ""

title.textContent = episodes[index].title

episodes[index].images.forEach(src => {

const img = document.createElement("img")
img.src = src
container.appendChild(img)

})

window.scrollTo(0,0)
}

function renderEpisodeList(){

episodes.forEach((ep,i)=>{

const li = document.createElement("li")
li.textContent = ep.title

li.onclick = ()=>{

currentEpisode = i
renderEpisode(currentEpisode)

}

episodeList.appendChild(li)

})

}

document.getElementById("next").onclick = ()=>{

if(currentEpisode < episodes.length-1){
currentEpisode++
renderEpisode(currentEpisode)
}

}

document.getElementById("prev").onclick = ()=>{

if(currentEpisode > 0){
currentEpisode--
renderEpisode(currentEpisode)
}

}

renderEpisodeList()
renderEpisode(currentEpisode)