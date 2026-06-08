import { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useNavigate, Link } from "react-router-dom";

const QRScanner = () => {
    const navigate = useNavigate();

    const [scanning, setScanning] = useState(true);

    useEffect(() => {
        const scanner = new Html5QrcodeScanner(
            "reader",
            {
                fps: 10,
                qrbox: {
                    width: 280,
                    height: 280,
                },
            },
            false,
        );

        scanner.render(
            (decodedText) => {
                try {
                    const data = JSON.parse(decodedText);

                    setScanning(false);

                    scanner.clear().then(() => {
                        navigate(`/admin/assets/scan/${data.assetId}`);
                    });
                } catch (error) {
                    console.log(error);
                }
            },
            () => { },
        );

        return () => {
            scanner.clear().catch(() => { });
        };
    }, []);

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900">QR Scanner</h1>

                        <p className="text-slate-500 mt-2">
                            Scan asset QR codes to instantly access asset details, issue
                            assets, or process returns.
                        </p>
                    </div>

                    <Link
                        to="/admin"
                        className="bg-white px-4 py-2 rounded-xl shadow hover:shadow-md"
                    >
                        Dashboard
                    </Link>
                </div>

                {/* Info Cards */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">
                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="font-semibold text-lg">Scan Asset</h3>

                        <p className="text-slate-500 mt-2 text-sm">
                            Use your device camera to scan QR codes attached to assets.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="font-semibold text-lg">Instant Lookup</h3>

                        <p className="text-slate-500 mt-2 text-sm">
                            Retrieve inventory and booking data immediately.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="font-semibold text-lg">Quick Actions</h3>

                        <p className="text-slate-500 mt-2 text-sm">
                            Issue and return assets directly after scanning.
                        </p>
                    </div>
                </div>

                {/* Scanner */}

                <div className="bg-white rounded-3xl shadow-lg p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold">Camera Scanner</h2>

                        <p className="text-slate-500 mt-2">
                            Position the QR code inside the scanning area.
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <div className="w-full max-w-lg">
                            <div id="reader" className="rounded-2xl overflow-hidden" />
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <span
                            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${scanning
                                    ? "bg-green-100 text-green-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}
                        >
                            {scanning ? "Scanner Active" : "QR Detected"}
                        </span>
                    </div>
                </div>

                {/* Demo Instructions */}

                <div className="mt-8 bg-white rounded-2xl shadow p-6">
                    <h3 className="text-xl font-semibold mb-4">Demo Workflow</h3>

                    <div className="grid md:grid-cols-4 gap-4">
                        <div className="border rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold mb-2">1</div>
                            Scan QR
                        </div>

                        <div className="border rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold mb-2">2</div>
                            Open Asset
                        </div>

                        <div className="border rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold mb-2">3</div>
                            Issue Asset
                        </div>

                        <div className="border rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold mb-2">4</div>
                            Return Asset
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QRScanner;
