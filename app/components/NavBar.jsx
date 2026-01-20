import NavItem from "./NavItem"

const navItems = [
    {
    label: 'Why Cypress?',
    path: '/',
    dataTest: 'why-cypress-link',
    },
    {
    label: 'Overview',
    path: '/overview',
    dataTest: 'overview-link',
    },
    {
    label: 'Fundamentals',
    path: '/fundamentals',
    dataTest: 'fundamentals-link',
    },
    {
        label: 'Forms',
        path: '/forms',
        dataTest: 'forms-link',
    },
    {
        label: 'Examples',
        path: '/examples' ,
        dataTest: 'examples-link',
    },
    {
        label: 'Component',
        path: '/component' ,
        dataTest: 'component-link',
    },
    {
        label: 'Best Practices',
        path: '/best-practices',
        dataTest: 'best-practices-link',
    },
]

export default function NavBar(){
    return (
        <ul className="nav-bar">
            {
                navItems.map((item)=> (
                    <NavItem 
                    key={item.label} 
                    label={item.label} 
                    path={item.path}
                    dataTest={item.dataTest} />
                ))
            }
        </ul>
    )
}