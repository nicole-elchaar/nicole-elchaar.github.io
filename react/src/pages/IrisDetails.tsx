import Layout from '../components/Layout';

const IrisDetails = () => {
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
<img alt="An eye, it's unrolled, masked iris, and horizontal and vertical Gabor filters of the iris" src="assets/img/portfolio/iris-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/iris-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/iris-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/iris.png"/>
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
<strong>Title</strong>: Imposter Iris Detection
                    (Presentation Attack Detection)
                  </li>
<li><strong>Tech</strong>: Python (PyTorch, OpenCV)</li>
<li><strong>Date</strong>: February 2023 - May 2023</li>
<li>
<strong>Report</strong>:
                    <a href="assets/iris-report.pdf" rel="noopener noreferrer" target="_blank">
                      View PDF
                    </a>
</li>
<li>
<strong>Presentation</strong>:
                    <a href="https://docs.google.com/presentation/d/1N3V--NZNEnIwooc5WcqvbayM5SBrzmxov6_-A8vkIXg/edit?usp=sharing" rel="noopener noreferrer" target="_blank">
                      View Slides
                    </a>
</li>
<li>
<strong>Code</strong>:
                    <a href="mailto:njelchaar@gmail.com?subject=Interested in Iris PAD">
                      Please reach out!
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  For my final Media Forensics project, I developed a novel
                  presentation attack detection (PAD) system for iris images.
                </p>
<p>
                  One of most challenging parts in starting this project was
                  access to datasets. Because irises are protected as biometric
                  features, there are (rightfully) many approvals required to
                  get access. As fewer datasets were available than initially
                  expected, the scope of the project was greatly reduced from
                  aiming to create a generalizable model to aiming to create a
                  model to distinguish synthetically generated irises alone.
                </p>
<p>
                  For the details, please take a look at my report and
                  presentation.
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

export default IrisDetails;
