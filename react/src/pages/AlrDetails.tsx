import Layout from '../components/Layout';

const AlrDetails = () => {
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
<img alt="" src="assets/img/portfolio/alr-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/alr-details-2.gif"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/alr-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/alr-details-4.gif"/>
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
<strong>Title</strong>: Automated Lip Reading with an
                    Hourglass Network
                  </li>
<li>
<strong>Tech</strong>: Python (PyTorch, OpenCV, PySpark)
                  </li>
<li><strong>Date</strong>: September 2022 - November 2022</li>
<li>
<strong>Report</strong>:
                    <a href="assets/alr-report.pdf" rel="noopener noreferrer" target="_blank">
                      View PDF
                    </a>
</li>
<li>
<strong>Presentation</strong>:
                    <a href="https://docs.google.com/presentation/d/1Jb1jaJvRPcFln9eO9uSs98TFtYV9cgQP-zEzSE8sxok/edit?usp=sharing" rel="noopener noreferrer" target="_blank">
                      View Slides
                    </a>
</li>
<li>
<strong>Code</strong>:
                    <a href="mailto:njelchaar@gmail.com?subject=Interested in Automated Lip Reading">
                      Please reach out!
                    </a>
                    We borrowed heavily from
                    <a href="https://ieeexplore.ieee.org/document/9456014/" rel="noopener noreferrer" target="_blank">An Efficient Software for Building Lip Reading Models
                      Without Pains</a>, so feel free to start there.
                  </li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  For my Computer Vision final project, I teamed up with another
                  student to build an Automated Lip Reading Network.
                </p>
<h3>Motivation</h3>
<p>
                  Our motivation stemmed from the many uses of automated lip
                  reading. From recovering text from CCTV videos to live
                  audio-interpretation services for the deaf, automated lip
                  reading is a powerful tool. It is also a common vision
                  problem. The literature points to dozens of papers on the
                  topic.
                </p>
<p>
                  We wanted to build off of the literature by trying to use a
                  stacked hourglass network. Stacked hourglasses were recently
                  found to be effective in human pose estimation (think wooden
                  artist mannequins!) and are excellent at learning movements at
                  different scales. They have not yet been applied to lip
                  reading problems, and we wanted to see if it could pick up
                  both larger facial expressions and the subtle movements of the
                  lips.
                </p>
<h3>Implementation</h3>
<p>
                  We started with the
                  <a href="https://www.robots.ox.ac.uk/~vgg/data/lip_reading/lrw1.html" rel="noopener noreferrer" target="_blank">LRW dataset</a>
                  which is a collection of videos of 500 spoken English words
                  and is typically the benchmark for lip reading research. The
                  training set contains 800-1000 videos per word, and the
                  validation and test sets include 50 videos per word. The
                  videos primarily come from British news broadcasts.
                </p>
<p>
                  To validate our model, we compared it with a ResNet-18 model
                  as a baseline as it was found to perform almost as well as the
                  state-of-the-art models in the literature.
                </p>
<h3>The Details</h3>
<p>
                  Please take a look at our final report and presentation for
                  more information!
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

export default AlrDetails;
