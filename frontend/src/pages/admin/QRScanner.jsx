import { useEffect } from "react";

import { Html5QrcodeScanner } from "html5-qrcode";

import { useNavigate } from "react-router-dom";

const QRScanner = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const scanner = new Html5QrcodeScanner(
            "reader",
            {
                fps: 10,
                qrbox: 250,
            },
            false,
        );

        scanner.render(
            (decodedText) => {
                try {
                    const data = JSON.parse(decodedText);

                    navigate(`/admin/assets/scan/${data.assetId}`);
                } catch (error) {
                    console.log(error);
                }
            },
            () => { },
        );

        return () => {
            scanner.clear();
        };
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Scan QR</h1>

            <div id="reader" />
        </div>
    );
};

export default QRScanner;
