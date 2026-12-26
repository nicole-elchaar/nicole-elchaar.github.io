import Layout from '../components/Layout';

const J2jDetails = () => {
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
<img alt="" src="assets/img/portfolio/j2j-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/j2j-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/j2j-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/j2j.png"/>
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
<strong>Title</strong>: Job to Job Flows and Market
                    Performance
                  </li>
<li><strong>Tech</strong>: Python (PySpark)</li>
<li><strong>Date</strong>: Fall 2022</li>
<li>
<strong>Report</strong>:
                    <a href="assets/j2j-report.pdf" rel="noopener noreferrer" target="_blank">
                      View PDF
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  While unemployment is often considered a lagging economic
                  indicator, investors that believe in perfect market efficiency
                  would argue that any economic release, including unemployment,
                  should be immediately reflected in market performance.
                </p>
<p>
                  Hiring releases should have the same effect. As unemployment
                  rates are already well-studied and there is a vast amount of
                  data available for job-to-job flows in the U.S., I wanted to
                  explore whether it is possible to predict market performance
                  from lagging hiring data.
                </p>
<p>
                  Using the Granger Causality Test with a Ridge regression (due
                  to the high collinearity of the data), I found up to a 61.11%
                  relation between leading U.S. Federal hiring trends and
                  lagging S&P500 performance quarter over quarter with high
                  statistical significance for all models (p &lt; 0.021).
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

export default J2jDetails;
