import Layout from '../components/Layout';

const ClassificationDetails = () => {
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
<img alt="" src="assets/img/portfolio/classification-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/classification-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/classification-details-3.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/classification.jpg"/>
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
<strong>Title</strong>: Classification Algorithm Evaluation
                  </li>
<li><strong>Tech</strong>: Python</li>
<li><strong>Date</strong>: May 2022</li>
<li>
<strong>Presentation</strong>:
                    <a href="https://docs.google.com/presentation/d/1NjjLQtu4r75vgfvEFgM-W7QeBTWjmvEqbDTot1ppw7g" rel="noopener noreferrer" target="_blank">
                      View Slides
                    </a>
</li>
<li>
<strong>Report</strong>:
                    <a href="assets/classification-report.pdf" rel="noopener noreferrer" target="_blank">
                      View PDF
                    </a>
</li>
<li>
<strong>Code</strong>:
                    <a href="https://colab.research.google.com/drive/1JndorvCZpr8TJY0oQL5krC3BolruZ0zw" rel="noopener noreferrer" target="_blank">
                      View Notebook
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<h3>Objective</h3>
<p>
                  My team wanted to practice using supervised classification
                  techniques with hyperparameter tuning to determine the best
                  algorithm by dataset. We selected k-Nearest Neighbor, Naive
                  Bayes, and Convolutional Neural Network algorithms for our
                  evaluation and used them on the Cho, Iyer, and MNIST datasets
                  as described below.
                </p>
<h3>Datasets</h3>
<p>Cho and Iyer are gene sequence datasets.</p>
<p>
                  Cho et al. (1998) released a 15 point time-series of cdc28-13
                  yeast cultures undergoing mitosis with data collected every 10
                  minutes, showing nearly two full cell cycles. Ground truth
                  data provided with the dataset showed 5 distinct classes.
                </p>
<p>
                  Iyer et al. (1999) released an 11 point time-series of 517
                  gene probes during the first 24 hours of serum stimulation in
                  serum-starved human fibroblasts. There are 11 distinct classes
                  this set. We also note that one of these classes is a noise
                  data class which was removed prior to running the
                  classification algorithms.
                </p>
<p>
                  MNIST is a subset of the NIST dataset of 60,000
                  size-normalized and centered images of handwritten digits 0-9,
                  split into training, validation, and test sets. Because the
                  images are black and white, the pixels are represented as a
                  1x28x28 array.
                </p>
<h3>Hyperparameters</h3>
<p>
                  For KNN, we varied the number of nearest neighbors (k), the
                  type of voting (uniform or distance-weighted), and the
                  distance metric used (L1 norm, L2 norm, or cosine distance).
                  The best results came from k=15, distance-weighted voting, and
                  the L2 norm for the Cho dataset. For the Iyer dataset, k=5,
                  distance-weighted voting, and cosine distance were the best.
                  For the MNIST dataset, k=5, unweighted (uniform) voting, and
                  the L1 norm performed the best.
                </p>
<p>
                  For Naive Bayes, we ran cases with three distinct functions:
                  Gaussian, Multinomial, and Complement. We found the best
                  performance with the Gaussian model for Iyer and Cho datasets
                  and Multinomial for MNIST.
                </p>
<p>
                  For CNN, we varied the batch size and number of epochs,
                  finding that a batch size of 32 and 30 epochs gave the best
                  model across all sets.
                </p>
<h3>Evaluation</h3>
<p>
                  Our evaluation relies on accuracy, F1 score, and area under
                  the ROC curve. We used three-fold cross-validation on the
                  smaller Cho and Iyer datasets and ten-fold cross-validation on
                  the MNIST dataset. For each measurement, we averaged results
                  across three additional iterations.
                </p>
<p>
                  Using the optimal hyperparameters for each algorithm, we found
                  that Naive Bayes performed best on the Cho dataset with an
                  accuracy of 0.746 +/- 0.023, F1 score of 0.732 +/- 0.027, and
                  AUC of 0.840 +/- 0.015. KNN performed best on the Iyer dataset
                  with an accuracy of 0.750 +/- 0.003, an F1 score of 0.621 +/-
                  0.029, and an AUC of 0.799 +/- 0.006. CNN performed best on
                  the MNIST dataset with an accuracy of 0.977 +/- 0.006, an F1
                  score of 0.976 +/- 0.007, and an AUC of 0.987 +/- 0.004.
                </p>

<p>
                  For each algorithm, we saw comparable performance by dataset
                  despite the very different computation methods. While we would
                  expect CNN to perform best on MNIST image data, its accuracy
                  was only slightly higher than KNN and was much more
                  computationally expensive. In this general case, we do not
                  feel that the 0.4% difference in accuracy is justified for the
                  much expense required by the CNN algorithm. We also note here
                  that the significant difference in performance between the
                  MNIST and Cho and Iyer datasets is likely due to the size and
                  scale of the sets. MNIST is trained from 60,000 instances
                  while Cho and Iyer each have less than 1,000 instances.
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

export default ClassificationDetails;
