using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class DespesasController : ControllerBase
{

    private readonly DespesasService _despesasService;
    public DespesasController(DespesasService despesasService)
    {
        _despesasService = despesasService;
    }
    [HttpGet]
    public async Task<List<DespesaDto>> Get() =>
        await _despesasService.GetAsync();
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<DespesaDto>> Get(string id)
    {
        var despesa = await _despesasService.GetAsync(id);
        if (despesa == null)
        {
            return NotFound();
        }
        return despesa;
    }
    [HttpPost]
    public async Task<IActionResult> Post(DespesaDto newDespesa)
    {
        await _despesasService.CreateAsync(newDespesa);
        return CreatedAtAction(nameof(Get), new { id = newDespesa.Id }, newDespesa);
    }
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, DespesaDto updatedDespesa)
    {
        var despesa = await _despesasService.GetAsync(id);
        if (despesa == null)
            return NotFound();
        updatedDespesa.Id = despesa.Id;
        await _despesasService.UpdateAsync(id, updatedDespesa);
        return NoContent();
    }
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var despesa = await _despesasService.GetAsync(id);
        if (despesa == null)
            return NotFound();
        await _despesasService.RemoveAsync(id);
        return NoContent();
    }

}