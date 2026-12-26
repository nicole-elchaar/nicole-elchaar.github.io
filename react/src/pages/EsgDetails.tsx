import Layout from '../components/Layout';

const EsgDetails = () => {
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
<img alt="" src="assets/img/portfolio/esg-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/esg-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/esg-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/esg-details-4.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/esg.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: ESG Dashboard</li>
<li>
<strong>Tech</strong>: Python (Streamlit, Pandas, Plotly,
                    etc.)
                  </li>
<li><strong>Date</strong>: March 2023 - May 2023</li>
<li>
<strong>Dashboard</strong>:
                    <a href="https://nicole-elchaar-esg-dashboard-app-mpiwio.streamlit.app/" rel="noopener noreferrer" target="_blank">
                      Interactive Dashboard and Report
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  There is an idea of shared value by Michael Porter that
                  correlates productive environmental governance ingrained into
                  the business model with increased business success. In the
                  social and economic climate of today, we have reason to
                  believe that companies displaying care and concern should have
                  the most success for their stakeholders. At the same time, the
                  effort required to display this care and concern may detract
                  from productivity.
                </p>
<p>
                  As ESG scores have emerged in the last decade, we now have
                  metrics with which to measure a company's care and concern. By
                  introducing ESG scores as a critical factor in financial
                  performance of a company, we can explore the relationship
                  between shared value (high ESG) and market performance. Though
                  ESG scores have recently come under criticism, our initial
                  hypothesis was that companies with a high focus on ESG have a
                  relatively high company performance over time.
                </p>
<h3>The Big Picture</h3>
<p>
                  Has ESG changed the landscape of business? Are ESG metrics
                  correlated with increase company performance?
                </p>
<ol>
<li>
                    Have increasing ESG scores correlated with high or
                    increasing stock returns?
                  </li>
<li>Can ESG provide any value in predicting performance?</li>
</ol>
<h3>Metrics</h3>
<p>
                  The sources of our ESG metrics are Bloomberg, S&P Global, and
                  Yahoo Finance. All providers give total ESG scores, along with
                  scores for each of the environmental, social, and governance
                  pillars. Bloomberg and Yahoo Finance provide scores where
                  higher values correlate with higher alignment, while S&P
                  Global provides a ranking where lower values correlate with
                  higher alignment.
                </p>
<h3>The Analysis</h3>
<p>
                  Details of our models and analysis can be found on the
                  <a href="https://nicole-elchaar-esg-dashboard-app-mpiwio.streamlit.app/" rel="noopener noreferrer" target="_blank">Interactive Dashboard</a>.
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

export default EsgDetails;
