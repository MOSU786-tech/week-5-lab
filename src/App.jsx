import { useEffect, useState } from 'react';
import './App.css';
import APIForm from './components/APIForm';
import Gallery from './components/Gallery';

const ACCESS_KEY = import.meta.env.VITE_APP_ACCESS_KEY;

function App() {
  const [inputs, setInputs] = useState({
    url: '',
    format: '',
    no_ads: '',
    no_cookie_banners: '',
    width: '',
    height: '',
  });

  const [currentImage, setCurrentImage] = useState('');
  const [prevImages, setPrevImages] = useState([]);
  const [quota, setQuota] = useState(null);

  // Mentor tip: A dedicated reset helper keeps your submit flow readable.
  const reset = () => {
    setInputs({
      url: '',
      format: '',
      no_ads: '',
      no_cookie_banners: '',
      width: '',
      height: '',
    });
  };

  const getQuota = async () => {
    if (!ACCESS_KEY || ACCESS_KEY === 'YOUR_APIFLASH_ACCESS_KEY_HERE') {
      return;
    }

    try {
      // Mentor tip: Keep this endpoint separate from screenshot calls for easier debugging.
      const response = await fetch(
        `https://api.apiflash.com/v1/quota?access_key=${ACCESS_KEY}`,
      );
      const json = await response.json();
      setQuota(json);
    } catch (error) {
      console.error(error);
    }
  };

  const callAPI = async (query) => {
    // Mentor tip: Always parse JSON once and branch on expected keys (like url).
    const response = await fetch(query);
    const json = await response.json();

    if (!json.url) {
      alert(
        'No screenshot URL was returned. Please verify your inputs and try again.',
      );
    } else {
      setCurrentImage(json.url);
      setPrevImages((images) => [...images, json.url]);
      reset();
      getQuota();
    }
  };

  const makeQuery = (nextInputs) => {
    const wait_until = 'network_idle';
    const response_type = 'json';
    const fail_on_status = '400%2C404%2C500-511';

    // Mentor tip: Normalize URL once here so your query-building logic stays clean.
    const hasProtocol = /^https?:\/\//i.test(nextInputs.url);
    const fullURL = hasProtocol ? nextInputs.url : `https://${nextInputs.url}`;

    const query = `https://api.apiflash.com/v1/urltoimage?access_key=${ACCESS_KEY}&url=${encodeURIComponent(fullURL)}&format=${nextInputs.format}&width=${nextInputs.width}&height=${nextInputs.height}&no_cookie_banners=${nextInputs.no_cookie_banners}&no_ads=${nextInputs.no_ads}&wait_until=${wait_until}&response_type=${response_type}&fail_on_status=${fail_on_status}`;

    callAPI(query).catch(console.error);
  };

  const submitForm = () => {
    if (!ACCESS_KEY || ACCESS_KEY === 'YOUR_APIFLASH_ACCESS_KEY_HERE') {
      alert('Please add your APIFlash access key in the .env file first.');
      return;
    }

    const defaultValues = {
      format: 'jpeg',
      no_ads: 'true',
      no_cookie_banners: 'true',
      width: '1920',
      height: '1080',
    };

    if (!inputs.url) {
      alert('Please provide a website URL before submitting.');
      return;
    }

    const updatedInputs = { ...inputs };
    // Mentor tip: This fill step prevents blank values from breaking your API request.
    for (const [key, value] of Object.entries(inputs)) {
      if (value === '' && defaultValues[key]) {
        updatedInputs[key] = defaultValues[key];
      }
    }

    // Mentor tip: Use a local snapshot to avoid stale-state timing with setState.
    setInputs(updatedInputs);
    makeQuery(updatedInputs);
  };

  useEffect(() => {
    getQuota();
  }, []);

  const quotaResetDate = quota?.reset_at
    ? new Date(quota.reset_at * 1000).toLocaleString()
    : 'N/A';

  return (
    <div className="whole-page">
      {quota ? (
        <div className="quota">
          <p>
            Remaining queries: {quota.remaining} / {quota.limit}
          </p>
          <p>Resets: {quotaResetDate}</p>
        </div>
      ) : null}

      <header className="hero">
        <h1>Build Your Own Screenshot</h1>
        <p>
          Build custom website screenshots with APIFlash and keep your favorites
          in a gallery.
        </p>
      </header>

      <APIForm
        inputs={inputs}
        handleChange={(event) =>
          setInputs((prevState) => ({
            ...prevState,
            [event.target.name]: event.target.value.trim(),
          }))
        }
        onSubmit={submitForm}
      />

      {currentImage ? (
        <section className="panel">
          <h2>Current Screenshot</h2>
          <img className="screenshot" src={currentImage} alt="Screenshot returned" />
        </section>
      ) : (
        <div className="panel empty-state">Your screenshot preview will appear here.</div>
      )}

      <section className="panel">
        <h2>Current Query Status:</h2>
        <p className="query-preview">
          https://api.apiflash.com/v1/urltoimage?access_key=ACCESS_KEY
          <br />
          &amp;url={inputs.url || '...'}
          <br />
          &amp;format={inputs.format || '...'}
          <br />
          &amp;width={inputs.width || '...'}
          <br />
          &amp;height={inputs.height || '...'}
          <br />
          &amp;no_cookie_banners={inputs.no_cookie_banners || '...'}
          <br />
          &amp;no_ads={inputs.no_ads || '...'}
        </p>
      </section>

      <Gallery images={prevImages} />
    </div>
  );
}

export default App;
