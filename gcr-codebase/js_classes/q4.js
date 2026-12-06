// Q4: Custom Form Builder (Forms + Classes)
class FormBuilder {
  constructor(fields, containerId) {
    this.fields = fields;
    this.container = document.getElementById(containerId);
  }

  buildForm() {
    const form = document.createElement("form");
    form.id = "custom-generated-form";

    this.fields.forEach((field, index) => {
      const label = document.createElement("label");
      label.textContent = field.label;

      const input = document.createElement("input");
      input.type = field.type;
      input.name = field.name || `field${index + 1}`;
      input.placeholder = field.placeholder || field.label;
      if (field.required) input.required = true;
      label.appendChild(input);
      form.appendChild(label);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.textContent = "Submit";
    form.appendChild(submitButton);

    const result = document.createElement("pre");
    result.id = "generated-form-result";
    result.className = "output";
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = this.getFormData(form);
      result.textContent = JSON.stringify(values, null, 2);
    });

    this.container.replaceChildren(form, result);
  }

  getFormData(form = document.getElementById("custom-generated-form")) {
    return Object.fromEntries(new FormData(form).entries());
  }
}

const registrationFormBuilder = new FormBuilder([
  { type: "text", label: "Username", name: "username", required: true },
  { type: "email", label: "Email", name: "email", required: true },
  { type: "password", label: "Password", name: "password", required: true }
], "generated-form");

registrationFormBuilder.buildForm();
