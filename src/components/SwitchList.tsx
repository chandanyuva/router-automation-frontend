import { useSwitches } from '../hooks/useSwitches';

interface Props {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export default function SwitchList({ selectedId, onSelect }: Props) {
  const { data: switches, isLoading, error } = useSwitches();

  if (isLoading) return <div>Loading switches...</div>;
  if (error) return <div>Error loading switches</div>;

  return (
    <ul>
      {switches?.map(sw => (
        <li 
          key={sw.id}
          onClick={() => onSelect(sw.id)}
          className={`p-3 mb-2 rounded cursor-pointer ${
            selectedId === sw.id ? 'bg-blue-500 text-white' : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          <div className="font-bold">{sw.switch_node_ip}</div>
          <div className="text-sm opacity-80">{sw.switch_node_mac}</div>
        </li>
      ))}
    </ul>
  );
}