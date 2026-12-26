import Layout from '../components/Layout';

const Page10kSentimentsDetails = () => {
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
<img alt="" src="assets/img/portfolio/10K-sentiments-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/10K-sentiments-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/10K-sentiments-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/10K-sentiments.png"/>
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
<strong>Title</strong>: 10-K Insights: Sentiment Analysis
                    and Stock Returns
                  </li>
<li>
<strong>Tech</strong>: Python (Pandas, Statsmodels,
                    BeautifulSoup)
                  </li>
<li><strong>Date</strong>: March 2023</li>
<li>
<strong>Report</strong>:
                    <a href="https://github.com/nicole-elchaar/10K-sentiments/blob/main/report.ipynb" rel="noopener noreferrer" target="_blank">
                      View Notebook
                    </a>
</li>
<li>
<strong>Code</strong>:
                    <a href="https://github.com/nicole-elchaar/10K-sentiments" rel="noopener noreferrer" target="_blank">
                      View Repository
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  10-K filings are a rich source of information for investors
                  and are expected to be objective and factual. As a midterm
                  project in Data Science for Finance, I explored whether 10-K
                  filings implicitly contain value-relevant information in the
                  sentiment of the text.
                </p>
<p>
                  I did this by examining the relationships between sentiments
                  found in 10-K filings and returns following the 10-K's release
                  using two valence-based dictionaries and three topic-based
                  schemes (with financial stability, corporate governance, and
                  e-commerce themes). I found higher absolute correlations for
                  positive sentiments in general, with the largest magnitudes
                  for positive e-commerce topics, positive LM sentiment,
                  negative LM sentiment, and positive financial stability
                  topics.
                </p>
<h2>The Details</h2>
<p>
                  Please see the
                  <a href="https://github.com/LeDataSciFi/asgn-05-nicole-elchaar/blob/main/report.ipynb" rel="noopener noreferrer" target="_blank">
                    report
                  </a>
                  for a detailed explanation of the data, methodology, and topic
                  selection, along with the final analysis.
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

export default Page10kSentimentsDetails;
