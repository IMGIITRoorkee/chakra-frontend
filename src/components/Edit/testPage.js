// A small page shaped like the real ones. Returns a new copy each time, since the helpers change what they're given.
export const makePage = () => ({
  id: '0',
  label: 'HTML',
  children: [
    { id: '1', label: 'Head', children: [] },
    {
      id: '2',
      label: 'Body',
      children: [
        {
          id: '3',
          label: 'HalfWidthContainer',
          innerText: '',
          children: [
            {
              id: '4',
              label: 'FirstContainer',
              innerText: '',
              children: [
                {
                  id: '5',
                  label: 'TitleBar',
                  innerText: '',
                  children: [
                    { id: '6', label: 'TypographyText', innerText: 'Admissions' }
                  ]
                }
              ]
            },
            { id: '7', label: 'SecondContainer', innerText: '' }
          ]
        },
        {
          id: '8',
          label: 'FullWidthContainer',
          innerText: '',
          children: [
            {
              id: '9',
              label: 'TabContainer',
              type: 'primary',
              children: [
                {
                  id: '10',
                  label: 'Tab',
                  innerText: 'Fees',
                  children: [{ id: '11', label: 'Content', innerText: '' }]
                }
              ]
            }
          ]
        },
        { id: '12', label: 'Footer', children: [] }
      ]
    }
  ]
})
