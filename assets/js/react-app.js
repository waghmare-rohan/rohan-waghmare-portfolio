// Contact form made with React and Bootstrap classes
var h = React.createElement;

function ContactForm() {
  var [name, setName] = React.useState("");
  var [subject, setSubject] = React.useState("");
  var [message, setMessage] = React.useState("");
  var [status, setStatus] = React.useState("");

  // Open the visitor's email app with the message filled in
  function sendMessage(event) {
    event.preventDefault();
    if (!name.trim() || !subject.trim() || !message.trim()) {
      setStatus("Please fill in all three fields.");
      return;
    }
    setStatus("Opening your email app. If nothing opens, email waghmare.rohan193@gmail.com");
    window.location.href =
      "mailto:waghmare.rohan193@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(message + "\n\nFrom " + name);
  }

  // One label with one input box
  function field(label, tag, value, setValue) {
    return h(
      "label",
      { className: "form-label d-block" },
      label,
      h(tag, {
        name: label.toLowerCase(),
        autoComplete: label === "Name" ? "name" : "off",
        className: "form-control",
        required: true,
        value: value,
        rows: tag === "textarea" ? 4 : undefined,
        onChange: function (event) {
          setValue(event.target.value);
        },
      }),
    );
  }

  return h(
    "form",
    { onSubmit: sendMessage },
    field("Name", "input", name, setName),
    field("Subject", "input", subject, setSubject),
    field("Message", "textarea", message, setMessage),
    h("button", { type: "submit", className: "btn btn-dark" }, "Open Email Draft"),
    h("p", { role: "status", className: "small mt-2 mb-0" }, status),
    h(
      "p",
      { className: "small mt-2 mb-0" },
      "This form does not send directly. It opens a draft in your email app.",
    ),
  );
}

ReactDOM.createRoot(document.getElementById("ticket-root")).render(
  h(ContactForm),
);
