# Xperience by Kentico Labs: Content Model Graph

[![Kentico Labs](https://img.shields.io/badge/Kentico_Labs-grey?labelColor=orange&logo=data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic3ZnLWljb24iIHN0eWxlPSJ3aWR0aDogMWVtOyBoZWlnaHQ6IDFlbTt2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO2ZpbGw6IGN1cnJlbnRDb2xvcjtvdmVyZmxvdzogaGlkZGVuOyIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik05NTYuMjg4IDgwNC40OEw2NDAgMjc3LjQ0VjY0aDMyYzE3LjYgMCAzMi0xNC40IDMyLTMycy0xNC40LTMyLTMyLTMyaC0zMjBjLTE3LjYgMC0zMiAxNC40LTMyIDMyczE0LjQgMzIgMzIgMzJIMzg0djIxMy40NEw2Ny43MTIgODA0LjQ4Qy00LjczNiA5MjUuMTg0IDUxLjIgMTAyNCAxOTIgMTAyNGg2NDBjMTQwLjggMCAxOTYuNzM2LTk4Ljc1MiAxMjQuMjg4LTIxOS41MnpNMjQxLjAyNCA2NDBMNDQ4IDI5NS4wNFY2NGgxMjh2MjMxLjA0TDc4Mi45NzYgNjQwSDI0MS4wMjR6IiAgLz48L3N2Zz4=)](https://github.com/Kentico/.github/blob/main/SUPPORT.md#labs-limited-support) [![CI: Build and Test](https://github.com/Kentico/xperience-by-kentico-content-model-graph/actions/workflows/ci.yml/badge.svg)](https://github.com/Kentico/xperience-by-kentico-content-model-graph/actions/workflows/ci.yml) [![NuGet Package](https://img.shields.io/nuget/vpre/Kentico.Xperience.Labs.ContentModelGraph.Admin.svg)](https://www.nuget.org/packages/Kentico.Xperience.Labs.ContentModelGraph.Admin)

> [!NOTE]
> This package replaces the old `Kentico.Xperience.ContentModelGraph` package (final version 1.1.0). To migrate, swap the package reference for `Kentico.Xperience.Labs.ContentModelGraph.Admin` and update `using Kentico.Xperience.ContentModelGraph` to `using Kentico.Xperience.Labs.ContentModelGraph.Admin`.

## Description

Content Model Graph adds an interactive application to the Xperience by Kentico administration. It visualizes relationships among:

- Page, reusable, email, and headless content types
- Reusable field schemas
- Taxonomies and forms
- Custom and system object types

The graph supports filtering, search highlighting, horizontal and vertical layouts, field-name labels, JSON export, a minimap, and cache refresh.

A **Content model graph (Labs)** tab is also added to content types, reusable field schemas, and taxonomies. Each tab shows the same graph filtered to that object and its immediate neighbors.

The package also adds a **Content graph (Labs)** page to reusable content items, web pages, emails, headless items, and forms. This page draws the current item together with the items that reference it and the items it references, and each node can be expanded to walk further out. It surfaces references stored in Page Builder widget, section, and page template properties - including personalization variants, which are otherwise invisible until the variant is selected in the builder - as well as taxonomy tags and forms embedded through the Form Widget. A form's page reverses the relationship and shows the content items that embed it.

The graph is generated from Xperience metadata. It does not inspect application code or external data sources. Content model graph data is cached for 60 minutes and can be refreshed from the application toolbar.

### Screenshots

The whole Dancing Goat content model in the **Content model graph (Labs)** application, with the filters panel open:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-content-model-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-content-model-graph.png" width="800" alt="Content model graph (Labs) application showing every Dancing Goat content type, reusable field schema, taxonomy, and form, with the filters panel open">
</a>

The same graph filtered to the Commerce system object types and their references:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-commerce-model-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-commerce-model-graph.png" width="800" alt="Content model graph filtered to the Xperience Commerce system object types, such as Order, Order item, Customer, and Promotion, and the references between them">
</a>

The **Content model graph (Labs)** tab of the Coffee product content type, showing its neighbors:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-content-type-content-model-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-content-type-content-model-graph.png" width="800" alt="Content model graph tab of the Dancing Goat Coffee product content type, showing the Cafe type that references it, its reusable field schemas, and its taxonomies">
</a>

The **Content graph (Labs)** page of the Dancing Goat home page, showing the items its Page Builder widgets reference:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-web-page-content-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-web-page-content-graph.png" width="800" alt="Content graph (Labs) page of the Dancing Goat Home web page, showing the navigation item that links to it and the events, testimonials, images, and pages its widgets reference">
</a>

The **Content graph (Labs)** page of an email:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-email-content-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-email-content-graph.png" width="800" alt="Content graph (Labs) page of the Dancing Goat Autoresponder email, showing the social links and logo image it references">
</a>

The **Content graph (Labs)** page of a form, showing the page that embeds it through the Form Widget:

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-form-content-graph.png">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/images/screenshots/admin-form-content-graph.png" width="800" alt="Content graph (Labs) page of the Coffee sample list form, showing the Coffee samples landing page that embeds it through the Form widget">
</a>

### Videos

Watch and see how you can use this library to explore the entire data model of your Xperience by Kentico project.

<a href="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/docs/images/xperience-by-kentico-labs-content-model-graph-exploration.webm">
  <img src="https://raw.githubusercontent.com/Kentico/xperience-by-kentico-content-model-graph/refs/heads/main/docs/images/xperience-by-kentico-labs-content-model-graph-exploration.png" width="800" alt="Content Model Graph exploration demonstration">
</a>

## Requirements

### Library Version Matrix

| Xperience Version | Library Version                                         |
| ----------------- | ------------------------------------------------------- |
| >= 32.0.1         | 4.0.0                                                   |
| 31.11.x           | 3.0.0                                                   |
| 31.9.2 - 31.10.x  | 2.0.0                                                   |
| >= 31.7.3         | 1.0.0 - 1.1.0 (final release under the old package ID) |

### Dependencies

- [ASP.NET Core 10.0](https://dotnet.microsoft.com/en-us/download)
- [Xperience by Kentico](https://docs.kentico.com) 32.0.1 or newer

## Package Installation

```powershell
dotnet add package Kentico.Xperience.Labs.ContentModelGraph.Admin --version 3.0.0
```

## Quick Start

Register the graph builder before building the application:

```csharp
using Kentico.Xperience.Labs.ContentModelGraph.Admin;

builder.Services.AddContentModelGraph();
```

The package registers the **Content model graph (Labs)** application and its embedded Admin client module automatically. Grant a role the **View** permission for the **Content model graph (Labs)** application in _Role management_ to let its members open it; administrators always can.

## Full Instructions

See the [Usage Guide](./docs/Usage-Guide.md) for graph behavior and client development setup.

## Contributing

To see the guidelines for Contributing to Kentico open source software, please see [Kentico's `CONTRIBUTING.md`](https://github.com/Kentico/.github/blob/main/CONTRIBUTING.md) for more information and follow the [Kentico's `CODE_OF_CONDUCT`](https://github.com/Kentico/.github/blob/main/CODE_OF_CONDUCT.md).

Instructions and technical details for contributing to **this** project can be found in [Contributing Setup](./docs/Contributing-Setup.md).

## License

Distributed under the MIT License. See [`LICENSE.md`](./LICENSE.md) for more information.

## Support

[![Kentico Labs](https://img.shields.io/badge/Kentico_Labs-grey?labelColor=orange&logo=data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic3ZnLWljb24iIHN0eWxlPSJ3aWR0aDogMWVtOyBoZWlnaHQ6IDFlbTt2ZXJ0aWNhbC1hbGlnbjogbWlkZGxlO2ZpbGw6IGN1cnJlbnRDb2xvcjtvdmVyZmxvdzogaGlkZGVuOyIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik05NTYuMjg4IDgwNC40OEw2NDAgMjc3LjQ0VjY0aDMyYzE3LjYgMCAzMi0xNC40IDMyLTMycy0xNC40LTMyLTMyLTMyaC0zMjBjLTE3LjYgMC0zMiAxNC40LTMyIDMyczE0LjQgMzIgMzIgMzJIMzg0djIxMy40NEw2Ny43MTIgODA0LjQ4Qy00LjczNiA5MjUuMTg0IDUxLjIgMTAyNCAxOTIgMTAyNGg2NDBjMTQwLjggMCAxOTYuNzM2LTk4Ljc1MiAxMjQuMjg4LTIxOS41MnpNMjQxLjAyNCA2NDBMNDQ4IDI5NS4wNFY2NGgxMjh2MjMxLjA0TDc4Mi45NzYgNjQwSDI0MS4wMjR6IiAgLz48L3N2Zz4=)](https://github.com/Kentico/.github/blob/main/SUPPORT.md#labs-limited-support)

This project has **Kentico Labs limited support**.

See [`SUPPORT.md`](https://github.com/Kentico/.github/blob/main/SUPPORT.md#labs-limited-support) for more information.

For any security issues see [`SECURITY.md`](https://github.com/Kentico/.github/blob/main/SECURITY.md).
