// Mock time-series and top-viral items for demo/training purposes
export const timeSeries = {
  labels: [
    '00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00'
  ],
  datasets: [
    {
      label: 'Instagram (Reels)',
      data: [12, 18, 25, 30, 45, 60, 80, 120, 160, 200],
      borderColor: '#E1306C',
      backgroundColor: 'rgba(225,48,108,0.08)'
    },
    {
      label: 'Twitter (X)',
      data: [20, 25, 30, 38, 50, 65, 90, 110, 130, 170],
      borderColor: '#1DA1F2',
      backgroundColor: 'rgba(29,161,242,0.08)'
    },
    {
      label: 'YouTube (Shorts)',
      data: [5, 8, 10, 20, 35, 50, 70, 95, 140, 180],
      borderColor: '#FF0000',
      backgroundColor: 'rgba(255,0,0,0.08)'
    }
  ]
};

export const topViral = [
  { title: 'Reels: DIY Home Studio', platform: 'Instagram', metric: '35K plays', growth: '+120%' },
  { title: 'Short: 60s Productivity Hack', platform: 'YouTube', metric: '28K plays', growth: '+90%' },
  { title: '#EcoWeek', platform: 'X', metric: '15K mentions', growth: '+200%' },
  { title: 'Filter: NeonGlow', platform: 'Instagram', metric: '40K uses', growth: '+75%' },
  { title: 'Viral Dance #StepUp', platform: 'TikTok', metric: '120K uses', growth: '+150%' }
];
