import Layout from '../components/Layout';

const BudgetDetails = () => {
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
<img alt="" src="assets/img/portfolio/budget-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/budget-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/budget-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/budget.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: Personal Budget</li>
<li>
<strong>Tech</strong>: Google Spreadsheet + Google Form
                  </li>
<li><strong>Date</strong>: Summer 2019 — Present</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  I track my finances purchase-by-purchase with a Google Form
                  and spreadsheet. While I also use apps to track my finances,
                  the manual method helps me be more mindful about my spending.
                </p>
<p>
                  My budgeting template came from Reddit's
                  <a href="https://www.reddit.com/r/personalfinance/comments/53ktyv/budget_spreadsheet_with_google_form_for_tracking/" rel="noopener noreferrer" target="_blank">r/personalfinance</a>
                  page and is attributed to
                  <a href="https://www.reddit.com/user/cooledtube/" rel="noopener noreferrer" target="_blank">u/cooledtube</a>. I personalized the template by changing the theme and
                  adding a couple extra fields in the form.
                </p>
<p>
                  I enter each item I purchase into a Google Form which
                  populates my budget. I can see the percentage of income and
                  dollar amounts spent in each category per month.
                </p>
<p>
                  Along with the itemized receipt, I keep track of monthly
                  balances in each of my accounts. I auto-invest into index
                  funds every Monday and have a snapshot of my returns and net
                  worth all on the same page.
                </p>
<p>
                  In the future, I'd like to add a Google Apps Script to send
                  weekly updates to my inbox.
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

export default BudgetDetails;
