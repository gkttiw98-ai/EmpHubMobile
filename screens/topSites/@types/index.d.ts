interface SitesTypes {
  sitename: string;
  sitelink: string;
}

interface ListTypes extends SitesTypes {
  sites: any;
}

interface ListRenderTypes extends ListTypes {
    hubname: string;
}
