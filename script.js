document.addEventListener('DOMContentLoaded', () => {
    const tracks = [
        { title: 'ALIENTO DE CACUNA', url: './public/canciones/la_cacuna.mp3', image: ["./public/images/caca1.png","./public/images/caca2.png","./public/images/caca3.png","./public/images/caca4.png"]},
        { title: 'DURAZNOS EN ANIBAL', url: './public/canciones/duraznos_en_anibal.mp3', image: ["./public/images/durazno3.png", "./public/images/durazno1.png", "./public/images/durazno2.png"]  },
    ];

    let currentTrackIndex = 0;
    let isPlaying = false;
    let imageIndex = 0;
    let imageInterval;

    const trackTitleElement = document.getElementById('track-title');
    const audioElement = document.getElementById('audio');
    const trackImageElement = document.getElementById('track-image');
    const prevButton = document.getElementById('prev-btn');
    const playPauseButton = document.getElementById('play-pause-btn');
    const nextButton = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const volumeBar = document.getElementById('volume-bar');

    const loadTrack = (index) => {
        const track = tracks[index];
        trackTitleElement.textContent = track.title;
        audioElement.src = track.url;
        clearInterval(imageInterval);

        if (Array.isArray(track.image)) {
            trackImageElement.src = track.image[0];
            imageIndex = 0;
            imageInterval = setInterval(() => {
                imageIndex = (imageIndex + 1) % track.image.length;
                trackImageElement.src = track.image[imageIndex];
            }, 1500);
        } else {
            trackImageElement.src = track.image;
        }

        audioElement.pause();
        audioElement.currentTime = 0;
        isPlaying = false;
        playPauseButton.textContent = 'Play';
        progressBar.value = 0;
    };

    const playTrack = () => {
        audioElement.play();
        isPlaying = true;
        playPauseButton.textContent = 'Pause';
    };

    const pauseTrack = () => {
        audioElement.pause();
        isPlaying = false;
        playPauseButton.textContent = 'Play';
    };

    const togglePlayPause = () => {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    };

    const playNextTrack = () => {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
        loadTrack(currentTrackIndex);
        playTrack();
    };

    const updateProgressBar = () => {
        const duration = audioElement.duration;
        const currentTime = audioElement.currentTime;
        progressBar.value = (currentTime / duration) * 100;
    };

    const setProgress = () => {
        const duration = audioElement.duration;
        audioElement.currentTime = (progressBar.value / 100) * duration;
    };

    const updateVolume = () => {
        audioElement.volume = volumeBar.value;
    };

    prevButton.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            playTrack();
        }
    });

    playPauseButton.addEventListener('click', togglePlayPause);
    nextButton.addEventListener('click', playNextTrack);
    audioElement.addEventListener('timeupdate', updateProgressBar);
    progressBar.addEventListener('input', setProgress);
    volumeBar.addEventListener('input', updateVolume);
    audioElement.addEventListener('ended', playNextTrack);
    loadTrack(currentTrackIndex);
});