import Layout from '../components/Layout';

const YoutubeDetails = () => {
  return (
    <Layout>
<main id="main">

<section className="portfolio-details" id="portfolio-details">
<div className="container">
<div className="row gy-4">
<div className="col-lg-8">
<div className="portfolio-details-slider swiper-container">
<div className="swiper-wrapper align-items-center">
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/youtube-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/youtube-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/youtube-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/youtube-details-4.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/youtube.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li>
<strong>Title</strong>: Themes in Trending YouTube Videos
                  </li>
<li><strong>Tech</strong>: R</li>
<li><strong>Date</strong>: May 2021</li>
<li>
<strong>Dataset</strong>:
                    <a href="https://www.kaggle.com/datasnaek/youtube-new?select=USvideos.csv" rel="noopener noreferrer" target="_blank">https://www.kaggle.com/datasnaek/youtube-new</a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  For a data science project, my team of 4 decided to explore
                  themes in a dataset of trending YouTube videos in the United
                  States.
                </p>
<p>
                  I performed a sentiment analysis on the video titles using the
                  syuzhet package in R. With 4 different lexicons, I explored
                  the valence (positivity or negativity) and sentiments (anger,
                  anticipation, disgust, fear, joy, sadness, surprise, and/or
                  trust) conveyed in titles.
                </p>
<p>
                  I found that those that conveyed a high level of trust were
                  common among trending titles, especially among the very
                  highest level of popularity. It was also interesting that
                  while we saw a higher frequency of positive words by count,
                  there were a wider variety of (more unique) negative words in
                  titles.
                </p>
</div>
</div>
</div>
</div>
</section>

</main>

<div id="preloader"></div>
<a className="back-to-top d-flex align-items-center justify-content-center" href="#"><i className="bi bi-arrow-up-short"></i></a>
    </Layout>
  );
};

export default YoutubeDetails;
