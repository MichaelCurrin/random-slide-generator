/**
 * Main app module.
 */
import { createApp } from "https://unpkg.com/vue@3.4.38/dist/vue.esm-browser.js";

const App = {
  data() {
    return {
      title: "My Slideshow",
      slides: [],
      currentSlideIndex: 0,
      showSlideshow: false,
      width: 1280,
      height: 768
    };
  },
  computed: {
    currentSlide() {
      return this.slides[this.currentSlideIndex] || null;
    },
    slideshowCounter() {
      return `${this.currentSlideIndex + 1}/${this.slides.length}`;
    }
  },
  methods: {
    startSlideshow() {
      this.slides = [];
      this.generateSlides();
      this.currentSlideIndex = 0;
      this.showSlideshow = true;
    },
    generateSlides() {
      // Title slide
      this.slides.push({ type: "text", content: `<h1>${this.title}</h1>` });

      // Generate 5 random image slides
      for (let i = 0; i < 5; i++) {
        const randomSeed = Math.floor(Math.random() * 1000);
        const imageUrl = `https://picsum.photos/${this.width}/${this.height}?random=${randomSeed}`;
        this.slides.push({ type: "image", content: imageUrl });
      }

      // Thank you slide
      this.slides.push({ type: "text", content: "<h1>Thank You!</h1>" });
    },
    showSlide(index) {
      this.currentSlideIndex = index;
      this.showSlideshow = true;
    },
    nextSlide() {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % this.slides.length;
    },
    prevSlide() {
      this.currentSlideIndex = (this.currentSlideIndex - 1 + this.slides.length) % this.slides.length;
    },
    closeSlideshow() {
      this.showSlideshow = false;
    },
    handleSlideshowClick(event) {
      // Only advance if clicking on the overlay, image, or text
      const clickedElement = event.target;
      if (
        clickedElement.classList.contains('slideshow-overlay') ||
        clickedElement.classList.contains('slideshow-image') ||
        clickedElement.classList.contains('slideshow-text')
      ) {
        this.nextSlide();
      }
    },
    handleKeyDown(event) {
      if (!this.showSlideshow) return;

      if (event.key === "Escape") {
        this.closeSlideshow();
      } else if (event.key === "ArrowRight") {
        this.nextSlide();
      } else if (event.key === "ArrowLeft") {
        this.prevSlide();
      }
    }
  },
  mounted() {
    document.addEventListener("keydown", this.handleKeyDown);
  },
  beforeUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  },
  template: `
    <div class="container">
      <header>
        <h1>Random Slideshow Generator</h1>
        <p>
          <a href="https://github.com/MichaelCurrin/random-slide-generator" title="Go to GitHub repo">
            <img src="https://img.shields.io/static/v1?label=MichaelCurrin&message=random-slide-generator&color=blue&logo=github" alt="MichaelCurrin - random-slide-generator" />
          </a>
        </p>
      </header>

      <div class="form-container">
        <h2>About</h2>
        <p>
          Based on the <a href="https://www.powerpointkaraoke.com/">Powerpoint Karaoke</a> idea of presenting slides you've never seen before as an improvised theater game.
        </p>
        <br />
        <h2>How to play</h2>
        <p>
          Enter your own title. Start the slide show you'll and get 5 random slides (photographs) from <a href="https://picsum.photos/">picsum.photos</a> which you can use to improvise. You can interpret the image however you like from literal to abstract (e.g. a sunrise can represent joy or new beginnings).
        </p>

        <br />
        <h2>Play</h2>
        <form @submit.prevent="startSlideshow">
          <div class="form-group">
            <div class="form-input">
              <label for="title">Title:</label>
              <input type="text" id="slide-title" placeholder="Enter presentation title" v-model="title" size="30" required />
            </div>

            <div>
              <i>Tip: Use the left and right arrow keys to navigate.</i>
            </div>

            <div class="slideshow-button">
              <button type="button" @click="startSlideshow">Start Slideshow</button>
            </div>
          </div>
        </form>
      </div>

      <div class="gallery" v-if="slides.length > 0">
        <div v-for="(slide, index) in slides.filter(s => s.type === 'image')" :key="index" class="image-container">
          <img :src="slide.content" :alt="'Random image ' + index" :width="width" :height="height" @click="showSlide(index + 1)" />
        </div>
      </div>
    </div>

    <div class="slideshow-overlay" v-if="showSlideshow" @click="handleSlideshowClick">
      <span class="close-slideshow" @click="closeSlideshow">&times;</span>
      <div class="slideshow-container">
        <img v-if="currentSlide && currentSlide.type === 'image'" :src="currentSlide.content" class="slideshow-image" alt="Slideshow image" />
        <div v-if="currentSlide && currentSlide.type === 'text'" class="slideshow-text" v-html="currentSlide.content"></div>
        <div class="slideshow-controls">
          <span class="slideshow-counter">{{ slideshowCounter }}</span>
        </div>
      </div>
    </div>
  `
};

const app = createApp(App);
app.mount("#app");
