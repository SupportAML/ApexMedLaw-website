/** Keep in step with FOUND_US_OPTIONS in api/contact.ts, which drops any other value. */
const FOUND_US_OPTIONS = [
  'SEAK directory',
  'Google or another search',
  'A colleague or another attorney',
  'I have worked with you before',
  'Other',
];

interface FoundUsFieldProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

/** Optional "How did you find us?" question shared by every case-inquiry form. */
export function FoundUsField({ id, value, onChange }: FoundUsFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy mb-2">
        How did you find us? (optional)
      </label>
      <select
        id={id}
        name="foundUs"
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 rounded-xl border border-border bg-white text-foreground text-sm focus:border-electric focus:ring-1 focus:ring-electric focus:outline-none"
      >
        <option value="">Select...</option>
        {FOUND_US_OPTIONS.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
