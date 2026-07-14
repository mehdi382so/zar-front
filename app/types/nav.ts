export interface NavChild {
  title: string
  to: string
}

export interface NavItem {
  title: string
  to: string
  children?: NavChild[]
}
