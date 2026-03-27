const APIForm = ({ inputs, handleChange, onSubmit }) => {
  // Mentor tip: Keep labels and state keys aligned so map-based forms stay easy to scale.
  const inputsInfo = [
    "Input a website you want to screenshot (example: example.com, no https:// needed)",
    "Choose image format: jpeg, png, or webp",
    "Set true or false to hide ads on the captured page",
    "Set true or false to hide cookie consent banners",
    "Choose the screenshot width in pixels",
    "Choose the screenshot height in pixels",
  ];

  return (
    <div className="panel">
      <h2>Select Your Image Attributes:</h2>
      <form
        className="form-container"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        {inputs &&
          Object.entries(inputs).map(([category, value], index) => (
            <li className="form" key={category}>
              <h3>{category}</h3>
              <input
                type="text"
                name={category}
                value={value}
                placeholder="Input this attribute..."
                onChange={handleChange}
                className="textbox"
              />
              {/* Mentor tip: Immediate helper text reduces user mistakes before submit. */}
              <p>{inputsInfo[index]}</p>
            </li>
          ))}

        <button type="submit" className="button">
          Take that Pic!
        </button>
      </form>
    </div>
  );
};

export default APIForm;
