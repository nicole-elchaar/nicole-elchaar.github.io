import Layout from '../components/Layout';

const PortfolioDetails = () => {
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
<img alt="" src="assets/img/portfolio/portfolio-details-1.jpg"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/portfolio-details-2.jpg"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/portfolio-details-3.jpg"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Category</strong>: Web design</li>
<li><strong>Client</strong>: ASU Company</li>
<li><strong>Project date</strong>: 01 March, 2020</li>
<li>
<strong>Project URL</strong>:
                    <a href="#">www.example.com</a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>This is an example of portfolio detail</h2>
<p>
                  Autem ipsum nam porro corporis rerum. Quis eos dolorem eos
                  itaque inventore commodi labore quia quia. Exercitationem
                  repudiandae officiis neque suscipit non officia eaque itaque
                  enim. Voluptatem officia accusantium nesciunt est omnis
                  tempora consectetur dignissimos. Sequi nulla at esse enim cum
                  deserunt eius.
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

export default PortfolioDetails;
