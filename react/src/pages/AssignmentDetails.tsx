import Layout from '../components/Layout';

const AssignmentDetails = () => {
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
<img alt="" src="assets/img/portfolio/assignment-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/assignment-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/assignment-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/assignment.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: Assignment Dashboard</li>
<li>
<strong>Tech</strong>: Google Spreadsheet + Google Apps
                    Script
                  </li>
<li><strong>Date</strong>: Summer 2020 — Present</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  To keep track of my to-dos, I maintain a spreadsheet with the
                  assignment name, due date, priority, status, etc. Since I'm
                  always wrangling tabs, I set up a piece of Google Apps Script
                  to keep my assignments in my inbox. Every morning around 4 AM,
                  I'm greeted with my upcoming assignments.
                </p>
<p>
                  Honestly, linking the spreadsheet to the script wasn't the
                  difficult part — there was plenty of documentation for this
                  piece. Instead, the challenge was the CSS for the table. I
                  didn't realize that Google Apps Script doesn't directly
                  support CSS, so it took a while to realize why my table
                  rendered incorrectly. Eventually I treated my CSS file like an
                  HTML &lt;style&gt; header and imported it into my main HTML
                  document.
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

export default AssignmentDetails;
