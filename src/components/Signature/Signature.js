import React, { Component } from "react";
import axios from "../../axios-api";
import { toast } from "react-toastify";
import "./Signature.css";

class Signature extends Component {
  state = {
    itsId: "",
    signatureType: "",
    signature: null,
    saving: false,
  };

  handleSignatureTypeChange = (e) => {
    this.setState({
      signatureType: e.target.value,
      signature: null,
    });
  };

  handleFileChange = (event) => {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      this.setState({
        signature: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  addSignature = async (payload) => {
    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.token}`,
      },
    };

    const response = await axios.post(
      "/KGProject/addsignature",
      payload,
      config,
    );

    return response.data;
  };

  saveSignature = async () => {
    const {
      itsId,
      signatureType,
      signature,
    } = this.state;

    if (!itsId) {
toast.warning("Please enter ITS ID.");
      return;
    }

    if (!signatureType) {
toast.warning("Please select Signature Type.");
      return;
    }

    if (!signature) {
toast.warning("Please upload a signature.");      return;
    }

    try {
      this.setState({
        saving: true,
      });

      const response = await this.addSignature({
        ITSId: Number(itsId),
        SignatureType: signatureType,
        SignatureBase64: signature,
      });

      console.log("Signature saved:", response);

toast.success("Signature saved successfully.");

    } catch (error) {
      console.error("Error saving signature:", error);
      console.error("Status:", error.response?.status);
      console.error("Response:", error.response?.data);

toast.error("Unable to save signature.");

    } finally {
      this.setState({
        saving: false,
      });
    }
  };

  render() {
    const {
      itsId,
      signatureType,
      signature,
      saving,
    } = this.state;

    return (
      <div className="signature-page">


        <div className="signature-its-section">

          <label>
            ITS ID
          </label>

          <input
            type="number"
            className="signature-its-input"
            value={itsId}
            onChange={(e) =>
              this.setState({
                itsId: e.target.value,
              })
            }
            placeholder="Enter ITS ID"
          />

        </div>



        <div className="signature-form-row">

          <label>
            SIGNATURE TYPE
          </label>

          <select
            className="signature-select"
            value={signatureType}
            onChange={this.handleSignatureTypeChange}
          >

            <option value="">
              Select Signature Type
            </option>

            <option value="Manager">
              Managers Signature
            </option>

            <option value="MazaarMasool">
              (Mazaar Masool)
            </option>

            <option value="SigatulMazaraatMasool">
              (Sigatul Mazaraat Masool)
            </option>

          </select>

        </div>



        <div className="signature-section">

          <div className="section-heading">
            
          </div>

          <div className="signature-box">

            <div className="signature-title">
              SIGNATURE
            </div>

            <div className="signature-content">

              <div className="signature-preview">

                {signature ? (
                  <img
                    src={signature}
                    alt="User Signature"
                    className="signature-image"
                  />
                ) : (
                  <span>
                    No signature uploaded
                  </span>
                )}

              </div>


              <div className="upload-section">

                <label>
                  Upload Signature
                </label>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={this.handleFileChange}
                />

                <button
                  type="button"
                  className="signature-save-button"
                  disabled={saving}
                  onClick={this.saveSignature}
                >
                  {saving
                    ? "Saving..."
                    : "Save Signature"}
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>
    );
  }
}

export default Signature;