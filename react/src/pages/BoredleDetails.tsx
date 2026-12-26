import Layout from '../components/Layout';

const BoredleDetails = () => {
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
<img alt="Boredle Home - Boredle Button and 3 Reddit posts" src="assets/img/portfolio/boredle-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="Boredle Profile - Interests table with " src="assets/img/portfolio/boredle-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/boredle-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/boredle-details-4.png"/>
</div>
<div className="swiper-slide">
<img alt="Tech stack - Vue.js frontend, Python Flask backend, PostgreSQL database, Reddit external API, Heroku host" src="assets/img/portfolio/boredle-details-5.png"/>
</div>
<div className="swiper-slide">
<img alt="Database Schema" src="assets/img/portfolio/boredle-details-6.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/boredle.jpg"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: Boredle</li>
<li><strong>Tech</strong>: Vue + Flask + PostgreSQL</li>
<li><strong>Date</strong>: May 2022</li>
<li>
<strong>Demo</strong>:
                    <s>https://rammn.herokuapp.com</s>
<br/>
<a href="mailto:njelchaar@gmail.com?subject=Interested in Boredle">Our Heroku deployment is currently down. Please reach out
                      if you would like to see a demo.</a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  Myself and four teammates created Boredle, a web application
                  that combines the Reddit homepage with "I'm Feeling Lucky".
                </p>
<p>
                  As an unregistered user, you click the Boredle button and our
                  application returns 6 Reddit posts from the top 12 subreddits.
                  Signing in through Reddit OAuth gives you access to your
                  profile with a list of subreddits you have joined. We then
                  filter your searches based on these subreddits.
                </p>
<p>
                  In this demo, you can turn on Administrative mode and act as
                  an authorized user. You then have access to the Dashboard and
                  can explore details like the total number of users, most
                  recent searches, and number of searches per user. In an
                  official release, this toggle would not exist and Dashboard
                  authorization would be based only on privilege levels stored
                  in our database (as displayed in our ER diagram).
                </p>
<p>
                  I acted as a database engineer and backend engineer in the
                  project. We chose a relational database as we do not expect
                  significant changes to the data Reddit collects, and I
                  designed and created templated queries and routes that collect
                  and return data you see in the app. In addition, I helped to
                  route pages that our three-person frontend team created to the
                  app. You can see our stack and database design in the last two
                  images above.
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

export default BoredleDetails;
