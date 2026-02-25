import { LiveMicrophoneWaveform } from '@/components/waveform';

interface AudioWaveformProps {
  time: number;
}

export const AudioWaveform = ({ time }: AudioWaveformProps) => {
  return (
    <div className="flex w-full items-center gap-4">
      <LiveMicrophoneWaveform
        active
        updateRate={42}
        sensitivity={5}
        barGap={1}
        barWidth={4}
        fadeEdges
        className="max-h-12 grow tablet:max-h-8"
      />
      <p className="min-w-8 text-label-md text-secondary">
        {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
      </p>
    </div>
  );
};
