import './App.css';

const photos = [
  { id: 'fremont_older_open_space_preserve', title: 'Fremont Older Open Space Preserve', alt: 'Evening light on grassy hills beneath streaks of cloud', width: 8181, height: 6136 },
  { id: 'coastal_pasture_on_the_drive_to_big_sur', title: 'Coastal pasture on the drive to Big Sur', alt: 'Three cattle grazing beside a rocky shore and blue surf', width: 8370, height: 6278 },
  { id: 'russian_ridge_sunset', title: 'Russian Ridge sunset', alt: 'A band of orange sky above layers of forested ridges', width: 6230, height: 7788 },
  { id: 'hunters_point_sunrise', title: 'Hunters Point sunrise', alt: 'The rising sun above a dark hillside at Hunters Point', width: 6033, height: 8044 },
  { id: 'hunters_point_city', title: 'Hunters Point city view', alt: 'A view from a grassy hill across a city to distant mountains', width: 7876, height: 5907 },
  { id: 'mansion_in_the_mountains', title: 'Mansion in the mountains', alt: 'A house among dense trees below a sunlit slope', width: 8333, height: 6250 },
  { id: 'hakone_garden_house', title: 'Hakone Garden House', alt: 'Stone steps winding through a green garden', width: 6336, height: 7920 },
  { id: 'hakone_gardens_waterfall', title: 'Hakone Gardens waterfall', alt: 'Water falling between mossy rocks and autumn foliage', width: 6336, height: 7920 },
  { id: 'hakone_gardens_from_the_top', title: 'Hakone Gardens from the top', alt: 'Trees and shrubs surrounding a quiet pond', width: 9504, height: 6336 },
  { id: 'linda_street_from_19th', title: 'Looking down Linda Street from 19th', alt: 'Parked cars and closely spaced houses along a city street', width: 6336, height: 8429 },
];

function App() {
  return (
    <div className="page" id="top">
      <header className="masthead">
        <a className="wordmark" href="#top" aria-label="aaric.han, home">aaric.han</a>
        <nav aria-label="Main navigation">
          <a href="#teaching">Teaching</a>
          <a href="#music">Music</a>
          <a href="#photography" data-umami-event="Photography navigation">Photography</a>
        </nav>
      </header>
      <main>
        <section className="intro" aria-labelledby="name">
          <div className="bio">
            <h1 id="name">Aaric Han<span>.</span></h1>
            <p>
              <strong className="primary-role">Senior Design Verification Engineer @ <span className="employer">NVIDIA <img className="employer-logo" src="/nvidia.svg" alt="" /></span></strong>
              Teacher · Lifelong Learner<br />
              Photographer · Musician<br />
              Racket Sports Enjoyer · Disc Golfer
            </p>
            <a href="https://github.com/aarichan" data-umami-event="GitHub">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/aaric-han/" data-umami-event="LinkedIn">LinkedIn ↗</a>
            <a href="https://www.instagram.com/aaric.han/" data-umami-event="Instagram personal">Instagram ↗</a>
          </div>
          <a href="/photos/aaric_han_sf_portrait.jpeg" aria-label="San Francisco portrait, view at full resolution">
            <img className="hero-portrait" src="/photos/previews/aaric_han_sf_portrait-480.webp"
              srcSet="/photos/previews/aaric_han_sf_portrait-480.webp 480w, /photos/previews/aaric_han_sf_portrait-960.webp 960w"
              sizes="(max-width: 700px) 80vw, 360px" width="3945" height="4932"
              alt="Aaric with the San Francisco skyline in the evening light" />
          </a>
        </section>
        <div className="collection">
          <section id="teaching">
            <h2>Teaching</h2>
            <p>I started teaching as a senior in high school. I’ve taught math, English language arts, science, and social studies to K–12 students. Many of the students I’ve helped prepare for the SAT and ACT improved their scores and went on to attend their first-choice colleges. My students have also earned 4s and 5s on AP exams.</p>
            <p>At Duke, I was a head teaching assistant for computer systems and computer architecture. I wrote practice materials for students and helped train other TAs. In 2023, Duke’s computer science department recognized that work with the <a href="https://cs.duke.edu/news/undergraduate-awards-2023#:~:text=Aaric%20Han">Rebecca DeNardis Memorial Award</a>.</p>
            <p>I’ve taught students from their very first day on clarinet. In those first lessons, I teach them to read sheet music, finger notes, form an embouchure, and control their breathing. Some of those same students went on to earn seats in All-County and All-District bands! I’m proud of every student I’ve taught.</p>
          </section>
          <section id="music">
            <h2>Music</h2>
            <figure className="music-preview">
              <a className="photo-link" href="https://www.youtube.com/watch?v=8QgE_2MHNQ8" data-umami-event="Blue Shades on YouTube" aria-label="Watch the Blue Shades clarinet solo on YouTube">
                <img src="/music/blue-shades.jpg" width="480" height="360" alt="" loading="lazy" />
                <span>▶ Watch on YouTube ↗</span>
              </a>
              <figcaption>
                <span><i>Blue Shades</i> · Clarinet solo</span>
                <p>I remember being really nervous about playing such a long solo. 😅</p>
              </figcaption>
            </figure>
            <p>I also share music on Instagram at <a href="https://www.instagram.com/aaric.sings/" data-umami-event="Instagram music">@aaric.sings</a>.</p>
          </section>
          <section id="photography">
            <h2>Photography</h2>
            <div className="photo-grid">
            {photos.map(photo => (
              <figure key={photo.id}>
                <a className="photo-link" href={`/photos/${photo.id}.jpeg`}
                  data-umami-event="Open original photo" data-umami-event-photo={photo.id} aria-label={photo.title + ', view at full resolution'}>
                  <img src={`/photos/previews/${photo.id}-480.webp`}
                    srcSet={`/photos/previews/${photo.id}-480.webp 480w, /photos/previews/${photo.id}-960.webp 960w`}
                    sizes="(max-width: 700px) 90vw, 480px" alt={photo.alt}
                    width={photo.width} height={photo.height} loading="lazy" />
                  <span>View at full resolution ↗</span>
                </a>
                <figcaption>
                  <span className="photo-title" title={photo.title}>{photo.title}</span>
                  <small>{photo.width} × {photo.height} px</small>
                </figcaption>
              </figure>
            ))}
            </div>
            <a href="https://www.instagram.com/aaric.photos/" data-umami-event="Instagram photography">More photography on Instagram ↗</a>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
