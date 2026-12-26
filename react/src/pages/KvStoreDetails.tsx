import Layout from '../components/Layout';

const KvStoreDetails = () => {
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
<img alt="" src="assets/img/portfolio/kv-store-details-1.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/kv-store-details-2.png"/>
</div>
<div className="swiper-slide">
<img alt="" src="assets/img/portfolio/kv-store.png"/>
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
<strong>Title</strong>: Concurrent KV Store Net 🗝️🗄️🌐
                  </li>
<li><strong>Tech</strong>: C++ (Boost, Google Test)</li>
<li><strong>Date</strong>: December 2022</li>
<li>
<strong>Repository</strong>:
                    <a href="https://github.com/nicole-elchaar/concurrent-kv-store-net" rel="noopener noreferrer" target="_blank">
                      View Code
                    </a>
</li>
</ul>
</div>
<div className="portfolio-description">
<h2>About 🗝️🗄️🌐</h2>
<p>
                  This project implements a <strong>highly-concurrent</strong>,
                  <strong>highly-available</strong>
<strong>key-value storage system</strong> that accepts
                  requests over the network. As key-value stores play a
                  significant role in modern distributed systems, this
                  simplified version serves as a useful exercise in concurrent
                  programming and a starting point for more sophisticated
                  systems.
                </p>
<p>
                  Concurrent KV Store Net consists of two main components: a
                  server and a client. The server listens for incoming requests
                  from clients and handles them accordingly. The client makes
                  requests to the server to access the key-value store.
                </p>
<h3>Features 🌟</h3>
<ul>
<li>
                    Concurrent operation
                    <ul>
<li>
                        Uses a thread pool to serve as many requests as there
                        are threads available
                      </li>
<li>
                        Lock-free read operations allow simultaneous reads on
                        the same data
                      </li>
<li>
                        Locking write operations ensure correctness when
                        modifying data
                      </li>
</ul>
</li>
<li>
                    Generic storage
                    <ul>
<li>
                        Value types are arbitrary as they are stored in
                        byte-array format
                      </li>
</ul>
</li>
<li>
                    Custom communication protocol
                    <ul>
<li>
                        Requests and responses are sent over the network using a
                        custom protocol
                      </li>
<li>
                        Variable-length keys and content are supported in a
                        protocol similar to HTTP
                      </li>
</ul>
</li>
<li>
                    Correctness
                    <ul>
<li>
                        Concurrent operations are tested with gtest (Google
                        Test) for normal operation, stress testing, and edge
                        cases
                      </li>
</ul>
</li>
</ul>
<h3>Usage 🧭</h3>
<p>To test the key-value store, run the following command:</p>
<pre><code>./test &lt;host&gt; &lt;port&gt;</code></pre>
<p>For example:</p>
<pre><code>./test localhost 1895</code></pre>
<p>
                  By default, the program will run with four clients and one
                  server. We initialize the global hash map with 10,000
                  key-value pairs from the <em>users.txt</em> file.
                </p>
<h3>Dependencies 🧩</h3>
<ul>
<li>Make</li>
<li>boost</li>
<li>gtest</li>
</ul>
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

export default KvStoreDetails;
