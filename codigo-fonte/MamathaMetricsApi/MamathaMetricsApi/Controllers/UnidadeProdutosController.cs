using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

//[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class UnidadeProdutosController : ControllerBase
{

    private readonly UnidadeProdutosService _unidadeprodutosService;
    public UnidadeProdutosController(UnidadeProdutosService unidadeprodutosService)
    {
        _unidadeprodutosService = unidadeprodutosService;
    }
    [Authorize(Roles = "Vendas, Admin, Operacao")]
    [HttpGet]
    public async Task<List<UnidadeProdutoDto>> Get() =>
        await _unidadeprodutosService.GetAsync();
    [Authorize(Roles = "Vendas, Admin, Operacao")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<UnidadeProdutoDto>> Get(string id)
    {
        var unidadeproduto = await _unidadeprodutosService.GetAsync(id);
        if (unidadeproduto == null)
        {
            return NotFound();
        }
        return unidadeproduto;
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPost]
    public async Task<IActionResult> Post(UnidadeProdutoDto newUnidadeProduto)
    {
        await _unidadeprodutosService.CreateAsync(newUnidadeProduto);
        return CreatedAtAction(nameof(Get), new { id = newUnidadeProduto.Id }, newUnidadeProduto);
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, UnidadeProdutoDto updatedUnidadeProduto)
    {
        var unidadeproduto = await _unidadeprodutosService.GetAsync(id);
        if (unidadeproduto == null)
            return NotFound();
        updatedUnidadeProduto.Id = unidadeproduto.Id;
        await _unidadeprodutosService.UpdateAsync(id, updatedUnidadeProduto);
        return NoContent();
    }
    [Authorize(Roles = "Admin, Operacao")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var unidadeproduto = await _unidadeprodutosService.GetAsync(id);
        if (unidadeproduto == null)
            return NotFound();
        await _unidadeprodutosService.RemoveAsync(id);
        return NoContent();
    }

}