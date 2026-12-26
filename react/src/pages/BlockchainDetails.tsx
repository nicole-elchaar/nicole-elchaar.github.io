import Layout from '../components/Layout';

const BlockchainDetails = () => {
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
<img alt="" src="assets/img/portfolio/blockchain-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/blockchain-details-2.png"/>
</div>
</div>
<div className="swiper-pagination"></div>
</div>
</div>
<div className="col-lg-4">
<div className="portfolio-info">
<h3>Project Information</h3>
<ul>
<li><strong>Title</strong>: Building a Blockchain</li>
<li><strong>Tech</strong>: Rust</li>
<li><strong>Date</strong>: October 2020</li>
<li>
<strong>Code</strong>:
                    <a href="mailto:njelchaar@gmail.com?subject=Interested in Blockchain Code">
                      Please reach out!
                    </a>
                    Our professor asked that we keep the code private.
                  </li>
</ul>
</div>
<div className="portfolio-description">
<h2>About</h2>
<p>
                  For an elective course on blockchain, my team of 4 built a
                  blockchain in our language of choice. We chose Rust because we
                  wanted to learn something new, but its strict memory safety,
                  rules of ownership, and memory management made it quite a
                  challenge. Looking back, coding in Go would've been a better
                  choice.
                </p>
<p>
                  The project itself involved keeping track of our ledger
                  through a Merkle trie of blocks.
                </p>
<p>Each block contained:</p>
<ul>
<li>a hash of its data (with SHA256)</li>
<li>a timestamp (for added "randomization")</li>
<li>a difficulty target</li>
<li>a nonce</li>
<li>the data (bits from a specified file)</li>
<li>a hash of the previous block</li>
</ul>
<p>
                  We had to manage difficulty with a bit of bit-twiddling. Since
                  we wanted half of the maximum possible difficulty, we used
                  2^255 as our constant. (In reality, this was an array of 32
                  bits with the first bit as 0 and the rest as 255).
                </p>
<p>
                  We also added functionality to serialize and store our
                  blockchains. That way, our blockchains could be reloaded and
                  validated after our code went offline.
                </p>
<p>
                  My teammates were incredible at the bit-twiddling and actual
                  implementation of this project. I was helpful with
                  conceptualizing, but I wouldn't have gotten close to
                  completing this project without them.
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

export default BlockchainDetails;
