import { useState } from "react";
import "./App.css";
import Form from "./Form";
import FormDisplay from "./FormDisplay";

function App() {
    const [formData, setFormData] = useState({});
    const [isShowForm, setIsShowForm] = useState(true);

    return (
        <div className="main-container">
            {isShowForm ? (
                <Form
                    onSubmit={() => setIsShowForm(false)}
                    value={formData}
                    onChange={setFormData}
                />
            ) : (
                <FormDisplay
                    value={formData}
                    onBack={() => setIsShowForm(true)}
                />
            )}
        </div>
    );
}

export default App;
