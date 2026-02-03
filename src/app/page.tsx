import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center text-center space-y-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
        Trans-aware Measurement Kit
      </h1>

      <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg">
        A gentle, private way to capture your body measurements for tailoring—on your terms.
      </p>

      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-6 max-w-md">
        <h2 className="text-lg font-semibold text-purple-800 dark:text-purple-200 mb-3">
          Your Privacy Promise
        </h2>
        <ul className="text-left text-gray-700 dark:text-gray-300 space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>All data stays on your device—nothing is sent to servers</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>No photos or mirror-based instructions</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Skip any measurement—your export still works</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-600">✓</span>
            <span>Clear all your data anytime with one click</span>
          </li>
        </ul>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm max-w-md">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
          What You Get
        </h2>
        <ul className="text-left text-gray-600 dark:text-gray-300 space-y-2">
          <li className="flex items-start gap-2">
            <span>📄</span>
            <span>A tailor-ready PDF with your measurements</span>
          </li>
          <li className="flex items-start gap-2">
            <span>💾</span>
            <span>A JSON backup to save or share</span>
          </li>
          <li className="flex items-start gap-2">
            <span>💬</span>
            <span>A friendly intro paragraph for your tailor</span>
          </li>
        </ul>
      </div>

      <Link
        href="/comfort"
        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all"
      >
        Get Started
      </Link>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        Takes about 5-10 minutes. You can pause and resume anytime.
      </p>
    </div>
  );
}
