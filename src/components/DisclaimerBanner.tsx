export default function DisclaimerBanner() {
  return (
    <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 text-sm text-amber-800">
      <p className="font-semibold mb-1">Please verify before sending</p>
      <p>
        This tool suggests legislators based on school location. Because school
        and legislative district boundaries do not always match, please confirm
        your representatives before sending. Look up your address at{' '}
        <a
          href="https://mvic.sos.state.mi.us/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-medium"
        >
          Michigan Voter Information Center
        </a>
        .
      </p>
    </div>
  );
}
