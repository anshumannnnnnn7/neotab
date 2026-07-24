const video = document.getElementById("bg-video");

video.addEventListener("loadedmetadata", () => {

    // Don't start before 3 seconds
    const minTime = 3;

    // Don't start too close to the end
    const maxTime = video.duration - 5;

    // Pick a random starting point
    const randomTime = Math.random() * (maxTime - minTime) + minTime;

    video.currentTime = randomTime;

});