import Layout from '../components/Layout';

const ChatbotDetails = () => {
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
<img alt="" src="assets/img/portfolio/chatbot-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/chatbot-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/chatbot.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: AWS Pursuit Loan Chatbot</li>
<li>
<strong>Tech</strong>: Amazon Lex → Lambda → API
                    → DynamoDB
                  </li>
<li><strong>Date</strong>: June 2021</li>
<li>
<strong>Presentation</strong>:
                    <a href="https://docs.google.com/presentation/d/1Ogx3HzzRW4Uhel7l4Uy8_Ut95e3kmd6zZ1e8vbb0-fA" rel="noopener noreferrer" target="_blank">
                      View Slides
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  In a hackathon-style project, myself and 4 other teammates
                  were tasked with building a helpful banking tool. We had
                  &lt;48 hours to complete the project and presentation.
                </p>
<h3>The Problem</h3>
<p>
                  Our chatbot targets millennials who are buying their first
                  homes and cars but don't yet understand how credit will impact
                  cost over time. Millennials are lacking in financial literacy:
                  they are rejected more than any other generation when applying
                  for loans, mortgages, and credit cards, and ~25% of
                  millennials don't even know what a credit score is.
                </p>
<h3>Our Solution</h3>
<p>
                  Our solution needed to convert credit scores to loan rates in
                  a way that is <strong>interactive</strong>,
                  <strong>intuitive</strong>, and <strong>informative</strong>.
                </p>
<p>
                  A user starts by interacting with an Amazon Lex bot. The bot
                  gathers information from the interaction to feed into a
                  Node.js Lambda function (a piece of serverless code) that
                  includes the credit score of the user and whether they're
                  planning on getting an auto loan or a mortgage.
                </p>
<p>
                  This function passes the gathered information onto an API we
                  wrote. Our API retrieves the appropriate loan rate and returns
                  it to the user. If the user's credit score is low, we offer
                  resources on how to improve credit.
                </p>
<p>
                  For millennials, this chatbot offers a way to interact that is
                  <strong>comfortable</strong> for them,
                  <strong>educational</strong>, and offers a
                  <strong>quick</strong> response time.
                </p>
<p>
                  For the bank, the bot
                  <strong>increases client engagement</strong>,
                  <strong>saves money</strong> on call center operatives and
                  support staff, and
                  <strong>increases efficiency, scalability, and reliability</strong>
                  due to its cloud architecture.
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

export default ChatbotDetails;
