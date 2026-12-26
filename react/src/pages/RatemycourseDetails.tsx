import Layout from '../components/Layout';

const RatemycourseDetails = () => {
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
<img alt="" src="assets/img/portfolio/ratemycourse-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/ratemycourse-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/ratemycourse-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/ratemycourse-details-4.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/ratemycourse-details-5.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/ratemycourse.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: RateMyCourse</li>
<li><strong>Tech</strong>: Vue + Typescript</li>
<li><strong>Date</strong>: January 2021</li>
<li>
<strong>Demo</strong>:
                    <s>https://cse298-runtime-terror.herokuapp.com/sprint3</s>
<br/>
<a href="mailto:njelchaar@gmail.com?subject=Interested in RateMyCourse">Our Heroku deployment is currently down. Please reach out
                      if you would like to see a demo.</a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  In the winter of 2020-2021, myself and a team of 3 other
                  students set out on building an app to practice our web
                  development skills.
                </p>
<p>
                  We decided to make a forum similar to
                  <a href="https://www.ratemyprofessors.com" rel="noopener noreferrer" target="_blank">RateMyProfessors</a>
                  that allows a user to review and read course reviews.
                </p>
<p>
                  In each Sprint, we added additional functionality, first by
                  linking external CDN and NPM libraries. We practiced caching
                  with cookies and local storage, added Google authentication,
                  and deployed to Heroku.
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

export default RatemycourseDetails;
